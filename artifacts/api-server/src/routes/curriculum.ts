import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import {
  db,
  modulesTable,
  lessonsTable,
  completedLessonsTable,
  vocabCardsTable,
  exercisesTable,
} from "@workspace/db";
import {
  ListModulesParams,
  ListModulesResponse,
  ListLessonsParams,
  ListLessonsResponse,
  GetLessonParams,
  GetLessonResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/languages/:languageId/modules", async (req, res): Promise<void> => {
  const params = ListModulesParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const modules = await db
    .select()
    .from(modulesTable)
    .where(eq(modulesTable.languageId, params.data.languageId))
    .orderBy(asc(modulesTable.orderIndex));

  const completedLessons = await db.select().from(completedLessonsTable);
  const completedLessonIds = new Set(completedLessons.map((cl) => cl.lessonId));

  const allLessons = await db
    .select()
    .from(lessonsTable)
    .orderBy(asc(lessonsTable.orderIndex));

  const lessonsByModule: Record<number, typeof allLessons> = {};
  for (const lesson of allLessons) {
    if (!lessonsByModule[lesson.moduleId]) lessonsByModule[lesson.moduleId] = [];
    lessonsByModule[lesson.moduleId].push(lesson);
  }

  const enriched = modules.map((mod, idx) => {
    const modLessons = lessonsByModule[mod.id] ?? [];
    const completed = modLessons.filter((l) => completedLessonIds.has(l.id)).length;
    const prevModComplete =
      idx === 0 || (lessonsByModule[modules[idx - 1].id] ?? []).every((l) => completedLessonIds.has(l.id));
    return {
      ...mod,
      completedLessons: completed,
      isUnlocked: idx === 0 || prevModComplete,
    };
  });

  res.json(ListModulesResponse.parse(enriched));
});

router.get("/modules/:moduleId/lessons", async (req, res): Promise<void> => {
  const params = ListLessonsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const lessons = await db
    .select()
    .from(lessonsTable)
    .where(eq(lessonsTable.moduleId, params.data.moduleId))
    .orderBy(asc(lessonsTable.orderIndex));

  const completedLessons = await db.select().from(completedLessonsTable);
  const completedLessonIds = new Set(completedLessons.map((cl) => cl.lessonId));

  const enriched = lessons.map((lesson, idx) => ({
    ...lesson,
    isCompleted: completedLessonIds.has(lesson.id),
    isUnlocked: idx === 0 || completedLessonIds.has(lessons[idx - 1].id),
  }));

  res.json(ListLessonsResponse.parse(enriched));
});

router.get("/lessons/:lessonId", async (req, res): Promise<void> => {
  const params = GetLessonParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [lesson] = await db
    .select()
    .from(lessonsTable)
    .where(eq(lessonsTable.id, params.data.lessonId));

  if (!lesson) {
    res.status(404).json({ error: "Lesson not found" });
    return;
  }

  const completedLessons = await db.select().from(completedLessonsTable);
  const completedLessonIds = new Set(completedLessons.map((cl) => cl.lessonId));

  const vocabCards = await db
    .select()
    .from(vocabCardsTable)
    .where(eq(vocabCardsTable.lessonId, lesson.id));

  const exercises = await db
    .select()
    .from(exercisesTable)
    .where(eq(exercisesTable.lessonId, lesson.id))
    .orderBy(asc(exercisesTable.id));

  const detail = {
    ...lesson,
    isCompleted: completedLessonIds.has(lesson.id),
    isUnlocked: true,
    vocabCards: vocabCards.map((vc) => ({
      ...vc,
      nextReviewAt: vc.nextReviewAt.toISOString(),
    })),
    exercises: exercises.map((ex) => ({
      ...ex,
      options: ex.options ?? [],
    })),
  };

  res.json(GetLessonResponse.parse(detail));
});

export default router;

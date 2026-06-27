import { Router, type IRouter } from "express";
import { eq, desc, asc } from "drizzle-orm";
import {
  db,
  userProgressTable,
  completedLessonsTable,
  dailyActivityTable,
  lessonsTable,
  modulesTable,
  languagesTable,
  vocabCardsTable,
} from "@workspace/db";
import {
  GetProgressResponse,
  CompleteLessonBody,
  CompleteLessonResponse,
  GetDashboardResponse,
  SelectLanguageBody,
  SelectLanguageResponse,
} from "@workspace/api-zod";

async function getOrCreateProgress() {
  const [existing] = await db.select().from(userProgressTable);
  if (existing) return existing;
  const [created] = await db.insert(userProgressTable).values({}).returning();
  return created;
}

function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

const router: IRouter = Router();

router.get("/progress", async (req, res): Promise<void> => {
  const progress = await getOrCreateProgress();
  res.json(
    GetProgressResponse.parse({
      ...progress,
      lastActivityAt: progress.lastActivityAt?.toISOString() ?? null,
    })
  );
});

router.post("/progress/complete-lesson", async (req, res): Promise<void> => {
  const body = CompleteLessonBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const progress = await getOrCreateProgress();
  const { lessonId, minutesSpent, xpEarned = 20 } = body.data;

  // Skip if already completed
  const [alreadyDone] = await db
    .select()
    .from(completedLessonsTable)
    .where(eq(completedLessonsTable.lessonId, lessonId));

  if (!alreadyDone) {
    await db.insert(completedLessonsTable).values({ lessonId, minutesSpent, xpEarned });
  }

  const today = getTodayString();
  const [todayActivity] = await db
    .select()
    .from(dailyActivityTable)
    .where(eq(dailyActivityTable.date, today));

  if (todayActivity) {
    await db
      .update(dailyActivityTable)
      .set({
        minutesPracticed: todayActivity.minutesPracticed + minutesSpent,
        xpEarned: todayActivity.xpEarned + xpEarned,
        lessonsCompleted: todayActivity.lessonsCompleted + (alreadyDone ? 0 : 1),
      })
      .where(eq(dailyActivityTable.date, today));
  } else {
    await db.insert(dailyActivityTable).values({
      date: today,
      minutesPracticed: minutesSpent,
      xpEarned,
      lessonsCompleted: alreadyDone ? 0 : 1,
    });
  }

  // Streak logic
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  let newStreak = progress.currentStreak;
  if (progress.lastStreakDate !== today) {
    if (progress.lastStreakDate === yesterdayStr || progress.lastStreakDate === null) {
      newStreak = progress.currentStreak + 1;
    } else {
      newStreak = 1;
    }
  }

  const newTodayMinutes = progress.todayMinutes + minutesSpent;
  const newTotalXp = progress.totalXp + (alreadyDone ? 0 : xpEarned);
  const newTotalLessons = progress.totalLessonsCompleted + (alreadyDone ? 0 : 1);

  const [updated] = await db
    .update(userProgressTable)
    .set({
      totalXp: newTotalXp,
      totalLessonsCompleted: newTotalLessons,
      todayMinutes: newTodayMinutes,
      currentStreak: newStreak,
      longestStreak: Math.max(progress.longestStreak, newStreak),
      lastActivityAt: new Date(),
      lastStreakDate: today,
    })
    .where(eq(userProgressTable.id, progress.id))
    .returning();

  res.json(
    CompleteLessonResponse.parse({
      ...updated,
      lastActivityAt: updated.lastActivityAt?.toISOString() ?? null,
    })
  );
});

router.get("/progress/dashboard", async (req, res): Promise<void> => {
  const progress = await getOrCreateProgress();

  // Current language
  let currentLanguage = null;
  if (progress.selectedLanguageId) {
    const [lang] = await db
      .select()
      .from(languagesTable)
      .where(eq(languagesTable.id, progress.selectedLanguageId));
    currentLanguage = lang ?? null;
  }

  if (!currentLanguage) {
    const [firstLang] = await db.select().from(languagesTable).limit(1);
    currentLanguage = firstLang ?? { id: 1, name: "Spanish", nativeName: "Español", flag: "🇪🇸", difficulty: "easy", speakerCount: "500M+", description: null };
  }

  // Weekly activity — last 7 days
  const days: { date: string; minutesPracticed: number; xpEarned: number; lessonsCompleted: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const [activity] = await db
      .select()
      .from(dailyActivityTable)
      .where(eq(dailyActivityTable.date, dateStr));
    days.push({
      date: dateStr,
      minutesPracticed: activity?.minutesPracticed ?? 0,
      xpEarned: activity?.xpEarned ?? 0,
      lessonsCompleted: activity?.lessonsCompleted ?? 0,
    });
  }

  // Module progress for current language
  const modules = await db
    .select()
    .from(modulesTable)
    .where(eq(modulesTable.languageId, currentLanguage.id))
    .orderBy(asc(modulesTable.orderIndex));

  const allLessons = await db.select().from(lessonsTable).orderBy(asc(lessonsTable.orderIndex));
  const completedLessonRecords = await db.select().from(completedLessonsTable);
  const completedLessonIds = new Set(completedLessonRecords.map((cl) => cl.lessonId));

  const lessonsByModule: Record<number, typeof allLessons> = {};
  for (const lesson of allLessons) {
    if (!lessonsByModule[lesson.moduleId]) lessonsByModule[lesson.moduleId] = [];
    lessonsByModule[lesson.moduleId].push(lesson);
  }

  const moduleProgress = modules.slice(0, 6).map((mod, idx) => {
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

  // Vocab due count
  const now = new Date();
  const allVocab = await db
    .select()
    .from(vocabCardsTable)
    .where(eq(vocabCardsTable.languageId, currentLanguage.id));
  const vocabDueCount = allVocab.filter((v) => v.nextReviewAt <= now).length;

  // Recent XP (today)
  const today = getTodayString();
  const [todayActivity] = await db
    .select()
    .from(dailyActivityTable)
    .where(eq(dailyActivityTable.date, today));
  const recentXp = todayActivity?.xpEarned ?? 0;

  res.json(
    GetDashboardResponse.parse({
      progress: {
        ...progress,
        lastActivityAt: progress.lastActivityAt?.toISOString() ?? null,
      },
      currentLanguage,
      weeklyActivity: days,
      moduleProgress,
      vocabDueCount,
      recentXp,
    })
  );
});

router.post("/progress/select-language", async (req, res): Promise<void> => {
  const body = SelectLanguageBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const progress = await getOrCreateProgress();

  const [updated] = await db
    .update(userProgressTable)
    .set({ selectedLanguageId: body.data.languageId })
    .where(eq(userProgressTable.id, progress.id))
    .returning();

  res.json(
    SelectLanguageResponse.parse({
      ...updated,
      lastActivityAt: updated.lastActivityAt?.toISOString() ?? null,
    })
  );
});

export default router;

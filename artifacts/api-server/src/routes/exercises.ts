import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, exercisesTable, userProgressTable } from "@workspace/db";
import {
  SubmitExerciseParams,
  SubmitExerciseBody,
  SubmitExerciseResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/exercises/:exerciseId/submit", async (req, res): Promise<void> => {
  const params = SubmitExerciseParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = SubmitExerciseBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [exercise] = await db
    .select()
    .from(exercisesTable)
    .where(eq(exercisesTable.id, params.data.exerciseId));

  if (!exercise) {
    res.status(404).json({ error: "Exercise not found" });
    return;
  }

  const correct =
    body.data.answer.trim().toLowerCase() === exercise.correctAnswer.trim().toLowerCase();

  const xpEarned = correct ? exercise.xpReward : 0;

  if (correct && xpEarned > 0) {
    const [progress] = await db.select().from(userProgressTable);
    if (progress) {
      await db
        .update(userProgressTable)
        .set({ totalXp: progress.totalXp + xpEarned })
        .where(eq(userProgressTable.id, progress.id));
    }
  }

  res.json(
    SubmitExerciseResponse.parse({
      correct,
      correctAnswer: exercise.correctAnswer,
      explanation: exercise.explanation ?? null,
      xpEarned,
    })
  );
});

export default router;

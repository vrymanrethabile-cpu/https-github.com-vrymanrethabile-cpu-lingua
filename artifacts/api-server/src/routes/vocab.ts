import { Router, type IRouter } from "express";
import { eq, lte, asc } from "drizzle-orm";
import { db, vocabCardsTable } from "@workspace/db";
import {
  ListVocabQueryParams,
  ListVocabResponse,
  GetDueVocabQueryParams,
  GetDueVocabResponse,
  ReviewVocabParams,
  ReviewVocabBody,
  ReviewVocabResponse,
} from "@workspace/api-zod";

function getNextReviewDate(level: number, result: string): Date {
  const now = new Date();
  const intervals: Record<string, number[]> = {
    again: [1, 1, 1, 1, 1, 1],
    hard:  [1, 1, 3, 7, 14, 30],
    good:  [1, 3, 7, 14, 30, 60],
    easy:  [3, 7, 14, 30, 60, 120],
  };
  const levelDeltas = intervals[result] ?? intervals.good;
  const days = levelDeltas[Math.min(level, levelDeltas.length - 1)];
  const next = new Date(now);
  next.setDate(next.getDate() + days);
  return next;
}

const router: IRouter = Router();

router.get("/vocab", async (req, res): Promise<void> => {
  const query = ListVocabQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  let cards;
  if (query.data.languageId) {
    cards = await db
      .select()
      .from(vocabCardsTable)
      .where(eq(vocabCardsTable.languageId, query.data.languageId))
      .orderBy(asc(vocabCardsTable.id));
  } else {
    cards = await db
      .select()
      .from(vocabCardsTable)
      .orderBy(asc(vocabCardsTable.id));
  }

  res.json(
    ListVocabResponse.parse(
      cards.map((c) => ({ ...c, nextReviewAt: c.nextReviewAt.toISOString() }))
    )
  );
});

router.get("/vocab/due", async (req, res): Promise<void> => {
  const query = GetDueVocabQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const now = new Date();
  let dbQuery = db
    .select()
    .from(vocabCardsTable)
    .where(lte(vocabCardsTable.nextReviewAt, now));

  const results = await dbQuery;

  const filtered = query.data.languageId
    ? results.filter((c) => c.languageId === query.data.languageId)
    : results;

  const limited = query.data.limit ? filtered.slice(0, query.data.limit) : filtered;

  res.json(
    GetDueVocabResponse.parse(
      limited.map((c) => ({ ...c, nextReviewAt: c.nextReviewAt.toISOString() }))
    )
  );
});

router.post("/vocab/:vocabId/review", async (req, res): Promise<void> => {
  const params = ReviewVocabParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = ReviewVocabBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [card] = await db
    .select()
    .from(vocabCardsTable)
    .where(eq(vocabCardsTable.id, params.data.vocabId));

  if (!card) {
    res.status(404).json({ error: "Vocab card not found" });
    return;
  }

  const newLevel =
    body.data.result === "again"
      ? Math.max(0, card.reviewLevel - 1)
      : Math.min(5, card.reviewLevel + (body.data.result === "easy" ? 2 : 1));

  const nextReviewAt = getNextReviewDate(newLevel, body.data.result);

  const [updated] = await db
    .update(vocabCardsTable)
    .set({ reviewLevel: newLevel, nextReviewAt })
    .where(eq(vocabCardsTable.id, card.id))
    .returning();

  res.json(ReviewVocabResponse.parse({ ...updated, nextReviewAt: updated.nextReviewAt.toISOString() }));
});

export default router;

import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { languagesTable } from "./languages";
import { lessonsTable } from "./lessons";

export const vocabCardsTable = pgTable("vocab_cards", {
  id: serial("id").primaryKey(),
  languageId: integer("language_id").notNull().references(() => languagesTable.id),
  lessonId: integer("lesson_id").notNull().references(() => lessonsTable.id),
  word: text("word").notNull(),
  translation: text("translation").notNull(),
  pronunciation: text("pronunciation"),
  exampleSentence: text("example_sentence").notNull(),
  exampleTranslation: text("example_translation").notNull(),
  imageUrl: text("image_url"),
  reviewLevel: integer("review_level").notNull().default(0),
  nextReviewAt: timestamp("next_review_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertVocabCardSchema = createInsertSchema(vocabCardsTable).omit({ id: true });
export type InsertVocabCard = z.infer<typeof insertVocabCardSchema>;
export type VocabCard = typeof vocabCardsTable.$inferSelect;

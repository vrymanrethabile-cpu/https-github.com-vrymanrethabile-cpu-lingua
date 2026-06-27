import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { lessonsTable } from "./lessons";

export const exercisesTable = pgTable("exercises", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").notNull().references(() => lessonsTable.id),
  type: text("type").notNull().default("multiple_choice"),
  question: text("question").notNull(),
  options: text("options").array().notNull().default([]),
  correctAnswer: text("correct_answer").notNull(),
  hint: text("hint"),
  explanation: text("explanation"),
  xpReward: integer("xp_reward").notNull().default(5),
});

export const insertExerciseSchema = createInsertSchema(exercisesTable).omit({ id: true });
export type InsertExercise = z.infer<typeof insertExerciseSchema>;
export type Exercise = typeof exercisesTable.$inferSelect;

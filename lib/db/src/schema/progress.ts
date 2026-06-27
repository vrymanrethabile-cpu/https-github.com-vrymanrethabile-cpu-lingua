import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { languagesTable } from "./languages";
import { lessonsTable } from "./lessons";

export const userProgressTable = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  selectedLanguageId: integer("selected_language_id").references(() => languagesTable.id),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  totalXp: integer("total_xp").notNull().default(0),
  totalLessonsCompleted: integer("total_lessons_completed").notNull().default(0),
  totalVocabLearned: integer("total_vocab_learned").notNull().default(0),
  dailyGoalMinutes: integer("daily_goal_minutes").notNull().default(15),
  todayMinutes: integer("today_minutes").notNull().default(0),
  lastActivityAt: timestamp("last_activity_at", { withTimezone: true }),
  lastStreakDate: text("last_streak_date"),
});

export const completedLessonsTable = pgTable("completed_lessons", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").notNull().references(() => lessonsTable.id),
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
  minutesSpent: integer("minutes_spent").notNull().default(0),
  xpEarned: integer("xp_earned").notNull().default(0),
});

export const dailyActivityTable = pgTable("daily_activity", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  minutesPracticed: integer("minutes_practiced").notNull().default(0),
  xpEarned: integer("xp_earned").notNull().default(0),
  lessonsCompleted: integer("lessons_completed").notNull().default(0),
});

export const insertUserProgressSchema = createInsertSchema(userProgressTable).omit({ id: true });
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgressTable.$inferSelect;

export const insertCompletedLessonSchema = createInsertSchema(completedLessonsTable).omit({ id: true });
export type InsertCompletedLesson = z.infer<typeof insertCompletedLessonSchema>;

export const insertDailyActivitySchema = createInsertSchema(dailyActivityTable).omit({ id: true });
export type InsertDailyActivity = z.infer<typeof insertDailyActivitySchema>;

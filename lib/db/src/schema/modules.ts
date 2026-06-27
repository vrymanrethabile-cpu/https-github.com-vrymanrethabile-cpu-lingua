import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { languagesTable } from "./languages";

export const modulesTable = pgTable("modules", {
  id: serial("id").primaryKey(),
  languageId: integer("language_id").notNull().references(() => languagesTable.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  monthNumber: integer("month_number").notNull(),
  weekNumber: integer("week_number").notNull(),
  orderIndex: integer("order_index").notNull(),
  lessonCount: integer("lesson_count").notNull().default(0),
  xpReward: integer("xp_reward").notNull().default(100),
});

export const insertModuleSchema = createInsertSchema(modulesTable).omit({ id: true });
export type InsertModule = z.infer<typeof insertModuleSchema>;
export type Module = typeof modulesTable.$inferSelect;

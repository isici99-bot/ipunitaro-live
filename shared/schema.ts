import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const tarotReadings = pgTable("tarot_readings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  cards: jsonb("cards").notNull(), // Array of selected card data
  interpretation: text("interpretation").notNull(),
  createdAt: text("created_at").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTarotReadingSchema = createInsertSchema(tarotReadings).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type TarotReading = typeof tarotReadings.$inferSelect;
export type InsertTarotReading = z.infer<typeof insertTarotReadingSchema>;

// Tarot card types
export interface TarotCard {
  id: number;
  name: string;
  nameKo: string;
  suit?: string;
  type: 'major' | 'minor';
  uprightMeaning: string;
  reversedMeaning: string;
  uprightInterpretation: string;
  reversedInterpretation: string;
  keywords: string[];
  imageUrl: string;
}

export interface SelectedCard extends TarotCard {
  position: 'upright' | 'reversed';
  positionIndex: number; // 0: current, 1: obstacle, 2: advice, 3: future
}

export interface ReadingResult {
  cards: SelectedCard[];
  overallInterpretation: string;
  timestamp: string;
}

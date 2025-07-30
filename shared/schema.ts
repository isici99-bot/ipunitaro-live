import { pgTable, text, serial, integer, boolean, jsonb, varchar, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const tarotReadings = pgTable("tarot_readings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id"), // Changed to varchar to match users.id
  cards: jsonb("cards").notNull(), // Array of selected card data
  interpretation: text("interpretation").notNull(),
  situation: text("situation").notNull(), // 연애, 직장, 건강, 일반 등
  createdAt: text("created_at").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertTarotReadingSchema = createInsertSchema(tarotReadings).omit({
  id: true,
});

// Reading situations enum
export const READING_SITUATIONS = {
  LOVE: "연애",
  CAREER: "직장/진로", 
  HEALTH: "건강",
  MONEY: "금전/재물",
  FAMILY: "가족/인간관계",
  STUDY: "학업/성장",
  GENERAL: "일반운세"
} as const;

export type ReadingSituation = keyof typeof READING_SITUATIONS;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;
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

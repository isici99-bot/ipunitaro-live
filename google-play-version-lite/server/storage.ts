import { users, tarotReadings, type User, type UpsertUser, type TarotReading, type InsertTarotReading } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, SQL } from "drizzle-orm";

export interface IStorage {
  // User operations for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  // Tarot reading operations
  createTarotReading(reading: InsertTarotReading): Promise<TarotReading>;
  getTarotReadings(userId?: string): Promise<TarotReading[]>;
  getTarotReadingsByUserAndSituation(userId?: string, situation?: string): Promise<TarotReading[]>;
  clearAllTarotReadings(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async createTarotReading(insertReading: InsertTarotReading): Promise<TarotReading> {
    const [reading] = await db
      .insert(tarotReadings)
      .values(insertReading)
      .returning();
    return reading;
  }

  async getTarotReadingsByUserAndSituation(userId?: string, situation?: string): Promise<TarotReading[]> {
    const conditions: SQL[] = [];
    
    if (userId) {
      conditions.push(eq(tarotReadings.userId, userId));
    }
    
    if (situation) {
      conditions.push(eq(tarotReadings.situation, situation));
    }
    
    if (conditions.length > 0) {
      return await db.select().from(tarotReadings)
        .where(conditions.length === 1 ? conditions[0] : and(...conditions))
        .orderBy(desc(tarotReadings.createdAt));
    }
    
    return await db.select().from(tarotReadings).orderBy(desc(tarotReadings.createdAt));
  }

  async getTarotReadings(userId?: string): Promise<TarotReading[]> {
    if (userId) {
      return await db.select().from(tarotReadings)
        .where(eq(tarotReadings.userId, userId))
        .orderBy(desc(tarotReadings.createdAt))
        .limit(30);
    }
    return await db.select().from(tarotReadings)
      .orderBy(desc(tarotReadings.createdAt))
      .limit(30);
  }

  async clearAllTarotReadings(): Promise<void> {
    await db.delete(tarotReadings);
  }
}

export const storage = new DatabaseStorage();

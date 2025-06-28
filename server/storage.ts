import { users, tarotReadings, type User, type UpsertUser, type TarotReading, type InsertTarotReading } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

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

  async getTarotReadingsByUserAndSituation(userId?: number, situation?: string): Promise<TarotReading[]> {
    let query = db.select().from(tarotReadings).orderBy(desc(tarotReadings.createdAt));
    
    if (userId) {
      query = query.where(eq(tarotReadings.userId, userId));
    }
    
    if (situation) {
      query = query.where(eq(tarotReadings.situation, situation));
    }
    
    return await query;
  }

  async getTarotReadings(userId?: number): Promise<TarotReading[]> {
    if (userId) {
      return await db.select().from(tarotReadings).where(eq(tarotReadings.userId, userId)).orderBy(desc(tarotReadings.createdAt)).limit(30);
    }
    return await db.select().from(tarotReadings).orderBy(desc(tarotReadings.createdAt)).limit(30);
  }

  async clearAllTarotReadings(): Promise<void> {
    await db.delete(tarotReadings);
  }
}

export const storage = new DatabaseStorage();

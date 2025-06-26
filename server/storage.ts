import { users, tarotReadings, type User, type InsertUser, type TarotReading, type InsertTarotReading } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createTarotReading(reading: InsertTarotReading): Promise<TarotReading>;
  getTarotReadings(userId?: number): Promise<TarotReading[]>;
  getTarotReadingsByUserAndSituation(userId?: number, situation?: string): Promise<TarotReading[]>;
  clearAllTarotReadings(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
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

import { users, tarotReadings, type User, type InsertUser, type TarotReading, type InsertTarotReading } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createTarotReading(reading: InsertTarotReading): Promise<TarotReading>;
  getTarotReadings(userId?: number): Promise<TarotReading[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private tarotReadings: Map<number, TarotReading>;
  private currentUserId: number;
  private currentReadingId: number;

  constructor() {
    this.users = new Map();
    this.tarotReadings = new Map();
    this.currentUserId = 1;
    this.currentReadingId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createTarotReading(insertReading: InsertTarotReading): Promise<TarotReading> {
    const id = this.currentReadingId++;
    const reading: TarotReading = { ...insertReading, id };
    this.tarotReadings.set(id, reading);
    return reading;
  }

  async getTarotReadings(userId?: number): Promise<TarotReading[]> {
    const readings = Array.from(this.tarotReadings.values());
    if (userId) {
      return readings.filter(reading => reading.userId === userId);
    }
    return readings;
  }
}

export const storage = new MemStorage();

import { users, tarotReadings, creditTransactions, paymentSessions, type User, type UpsertUser, type TarotReading, type InsertTarotReading, type CreditTransaction, type InsertCreditTransaction, type InsertPaymentSession } from "@shared/schema";
import { db } from "./db";
import { createPrivateLogger } from "../shared/private-logger";
const console = createPrivateLogger("storage");
import { eq, desc, and, SQL, sql } from "drizzle-orm";

export interface IStorage {
  // User operations for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  // Tarot reading operations
  createTarotReading(reading: InsertTarotReading): Promise<TarotReading>;
  getTarotReadings(userId?: string): Promise<TarotReading[]>;
  getTarotReadingsByUserAndSituation(userId?: string, situation?: string): Promise<TarotReading[]>;
  clearAllTarotReadings(): Promise<void>;
  // Credit operations
  getUserCredits(userId: string): Promise<number>;
  getCreditTransactions(userId: string): Promise<CreditTransaction[]>;
  addCreditTransaction(transaction: InsertCreditTransaction): Promise<CreditTransaction>;
  getCreditTransactionByPaymentId(paymentId: string): Promise<CreditTransaction | undefined>;
  // Payment Session operations
  createPaymentSession(session: InsertPaymentSession): Promise<void>;
  getPaymentSession(orderId: string): Promise<typeof paymentSessions.$inferSelect | undefined>;
  deletePaymentSession(orderId: string): Promise<void>;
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

  // Credit operations
  async getUserCredits(userId: string): Promise<number> {
    const user = await this.getUser(userId);
    return user?.credits || 0;
  }

  async getCreditTransactions(userId: string): Promise<CreditTransaction[]> {
    return await db.select()
      .from(creditTransactions)
      .where(eq(creditTransactions.userId, userId))
      .orderBy(desc(creditTransactions.createdAt))
      .limit(100);
  }

  async addCreditTransaction(transaction: InsertCreditTransaction): Promise<CreditTransaction> {
    // Validate transaction type
    if (transaction.type !== 'charge' && transaction.type !== 'usage') {
      throw new Error("Invalid transaction type. Must be 'charge' or 'usage'");
    }

    // Validate amount is positive
    if (transaction.amount <= 0) {
      throw new Error("Transaction amount must be positive");
    }

    // Use database transaction to ensure atomicity
    return await db.transaction(async (tx) => {
      // Get current user credits
      const [currentUser] = await tx.select().from(users).where(eq(users.id, transaction.userId));
      
      if (!currentUser) {
        throw new Error("User not found");
      }

      const currentCredits = currentUser.credits || 0;
      
      // Calculate new balance
      const newBalance = transaction.type === 'charge'
        ? currentCredits + transaction.amount
        : currentCredits - transaction.amount;

      // Prevent negative balance
      if (newBalance < 0) {
        throw new Error("Insufficient credits");
      }

      // Update user credits
      await tx.update(users)
        .set({ credits: newBalance, updatedAt: new Date() })
        .where(eq(users.id, transaction.userId));

      // Insert transaction record
      const [newTransaction] = await tx.insert(creditTransactions)
        .values({
          ...transaction,
          balanceAfter: newBalance,
        })
        .returning();

      return newTransaction;
    });
  }

  async getCreditTransactionByPaymentId(paymentId: string): Promise<CreditTransaction | undefined> {
    const [tx] = await db.select()
      .from(creditTransactions)
      .where(eq(creditTransactions.paymentId, paymentId))
      .limit(1);
    return tx;
  }

  // Payment Session operations
  // In-memory fallback for when DB is unavailable (e.g. Neon endpoint disabled)
  private memSessions = new Map<string, typeof paymentSessions.$inferSelect>();

  async createPaymentSession(session: InsertPaymentSession): Promise<void> {
    // Always store in memory as primary fast-path (survives DB outages)
    const memRecord = {
      id: Date.now(),
      createdAt: new Date(),
      ...session,
    } as typeof paymentSessions.$inferSelect;
    this.memSessions.set(session.orderId, memRecord);
    console.log(`✅ Payment session cached in memory: ${session.orderId} tid=${session.tid}`);

    // Also try to persist to DB (non-blocking, best-effort)
    try {
      await db.insert(paymentSessions).values(session).onConflictDoUpdate({
        target: paymentSessions.orderId,
        set: session
      });
      console.log(`✅ Payment session persisted to DB: ${session.orderId}`);
    } catch (error) {
      console.warn("Payment session DB persistence skipped (using memory fallback):", (error as any)?.message?.split('\n')[0]);
    }
  }

  async getPaymentSession(orderId: string): Promise<typeof paymentSessions.$inferSelect | undefined> {
    // Check memory first (fastest, works even when DB is down)
    const memSession = this.memSessions.get(orderId);
    if (memSession) {
      console.log(`✅ Payment session found in memory: ${orderId}`);
      return memSession;
    }

    // Fallback to DB
    try {
      const [session] = await db.select().from(paymentSessions).where(eq(paymentSessions.orderId, orderId));
      if (session) console.log(`✅ Payment session found in DB: ${orderId}`);
      return session;
    } catch (error) {
      console.warn("Payment session DB lookup skipped:", (error as any)?.message?.split('\n')[0]);
      return undefined;
    }
  }

  async deletePaymentSession(orderId: string): Promise<void> {
    this.memSessions.delete(orderId);
    try {
      await db.delete(paymentSessions).where(eq(paymentSessions.orderId, orderId));
    } catch (error) {
      console.warn("Payment session DB delete skipped:", (error as any)?.message?.split('\n')[0]);
    }
  }
}

export const storage = new DatabaseStorage();

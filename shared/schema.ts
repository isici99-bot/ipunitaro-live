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
  credits: integer("credits").default(0).notNull(), // Current credit balance
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const tarotReadings = pgTable("tarot_readings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id"), // Changed to varchar to match users.id
  cards: jsonb("cards").notNull(), // Array of selected card data
  interpretation: text("interpretation").notNull(),
  situation: text("situation").default("기타"), // 연애, 직장, 건강, 일반 등 (과거 데이터 호환을 위해 nullable + 기본값)
  createdAt: text("created_at").notNull(),
});

// Credit transaction types
export const TRANSACTION_TYPES = {
  CHARGE: "charge",
  USAGE: "usage",
} as const;

export type TransactionType = typeof TRANSACTION_TYPES[keyof typeof TRANSACTION_TYPES];

// Credit transactions table
export const creditTransactions = pgTable(
  "credit_transactions",
  {
    id: serial("id").primaryKey(),
    userId: varchar("user_id").notNull().references(() => users.id),
    type: varchar("type").notNull(), // 'charge' or 'usage'
    amount: integer("amount").notNull(), // Charged or deducted credits (always positive)
    balanceAfter: integer("balance_after").notNull(), // Balance after transaction
    description: text("description"), // Transaction description
    packageCode: varchar("package_code"), // Product code entitlement: 'SINGLE_1' (4-card) or 'DEEP_1' (7-card deep). NULL = legacy SINGLE_1.
    readingId: integer("reading_id").references(() => tarotReadings.id, { onDelete: 'set null' }), // For usage transactions
    paymentId: varchar("payment_id"), // KakaoPay/Adyen payment ID
    paymentAmount: integer("payment_amount"), // Payment amount in currency smallest unit
    paymentCurrency: varchar("payment_currency", { length: 3 }), // KRW, USD, JPY, CNY
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_credit_transactions_user_created").on(table.userId, table.createdAt),
    index("idx_credit_transactions_payment").on(table.paymentId),
  ]
);

// Payment session persistence for mobile redirects
export const paymentSessions = pgTable("payment_sessions", {
  id: serial("id").primaryKey(),
  orderId: varchar("order_id").notNull().unique(),
  tid: varchar("tid").notNull(),
  partnerUserId: varchar("partner_user_id").notNull(),
  itemName: varchar("item_name").notNull(),
  amount: integer("amount").notNull(),
  type: varchar("type").notNull(), // 'credit' or 'subscription'
  planCode: varchar("plan_code"), // for subscriptions
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertTarotReadingSchema = createInsertSchema(tarotReadings).omit({
  id: true,
});

export const insertCreditTransactionSchema = createInsertSchema(creditTransactions)
  .omit({
    id: true,
    createdAt: true,
    balanceAfter: true, // Computed server-side
  })
  .refine((data) => data.amount > 0, {
    message: "Amount must be positive",
    path: ["amount"],
  })
  .refine((data) => data.type === 'charge' || data.type === 'usage', {
    message: "Type must be 'charge' or 'usage'",
    path: ["type"],
  });

// Subscription plans
export const SUBSCRIPTION_PLANS = {
  MONTHLY: {
    code: 'MONTHLY',
    name: '월간 구독',
    nameEn: 'Monthly Subscription',
    credits: 30,
    price: 9900,
    currency: 'KRW',
    description: '매월 30 크레딧 자동 충전',
  },
  YEARLY: {
    code: 'YEARLY', 
    name: '연간 구독',
    nameEn: 'Yearly Subscription',
    credits: 400,
    price: 99000,
    currency: 'KRW',
    description: '연 400 크레딧 (33% 할인)',
  },
} as const;

export type SubscriptionPlanCode = keyof typeof SUBSCRIPTION_PLANS;

// Subscription status
export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
  PENDING: 'pending',
} as const;

export type SubscriptionStatus = typeof SUBSCRIPTION_STATUS[keyof typeof SUBSCRIPTION_STATUS];

// Subscriptions table
export const subscriptions = pgTable(
  "subscriptions",
  {
    id: serial("id").primaryKey(),
    userId: varchar("user_id").notNull().references(() => users.id),
    planCode: varchar("plan_code").notNull(), // MONTHLY, YEARLY
    status: varchar("status").notNull().default('pending'), // active, cancelled, expired, pending
    sid: varchar("sid"), // 카카오페이 정기결제 SID
    nextBillingDate: timestamp("next_billing_date"),
    lastBillingDate: timestamp("last_billing_date"),
    cancelledAt: timestamp("cancelled_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_subscriptions_user").on(table.userId),
    index("idx_subscriptions_status").on(table.status),
  ]
);

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPaymentSessionSchema = createInsertSchema(paymentSessions).omit({
  id: true,
  createdAt: true,
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;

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
export type CreditTransaction = typeof creditTransactions.$inferSelect;
export type InsertCreditTransaction = z.infer<typeof insertCreditTransactionSchema>;
export type PaymentSession = typeof paymentSessions.$inferSelect;
export type InsertPaymentSession = z.infer<typeof insertPaymentSessionSchema>;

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
  /** 0-3 for SINGLE_1 (past/present/future/conclusion), 0-6 for DEEP_1 deep spread. */
  positionIndex: number;
}

export interface ReadingResult {
  cards: SelectedCard[];
  overallInterpretation: string;
  timestamp: string;
}

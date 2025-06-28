import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateAITarotReading } from "./openai-tarot";
import { insertTarotReadingSchema } from "@shared/schema";
import { z } from "zod";
import Stripe from "stripe";
import { setupAuth, isAuthenticated } from "./replitAuth";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-05-28.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
  
  // Generate enhanced AI tarot interpretation
  app.post("/api/tarot/ai-interpretation", async (req, res) => {
    try {
      const { cards, userQuestion, situation } = req.body;
      
      if (!cards || !Array.isArray(cards) || cards.length !== 4) {
        return res.status(400).json({ 
          error: "4장의 카드 정보가 필요합니다." 
        });
      }

      const aiInterpretation = await generateAITarotReading(cards, userQuestion, situation);
      res.json({ interpretation: aiInterpretation });
    } catch (error) {
      console.error("AI 타로 해석 생성 오류:", error);
      res.status(500).json({ message: "AI 타로 해석을 생성할 수 없습니다." });
    }
  });

  // Generate a new tarot reading
  app.post("/api/tarot/reading", async (req, res) => {
    try {
      const validatedData = insertTarotReadingSchema.parse(req.body);
      const reading = await storage.createTarotReading(validatedData);
      res.json(reading);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid request data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create tarot reading" });
      }
    }
  });

  // Get tarot readings
  app.get("/api/tarot/readings", async (req, res) => {
    try {
      const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
      const readings = await storage.getTarotReadings(userId);
      res.json(readings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tarot readings" });
    }
  });

  // Generate personalized reading based on user question and card names
  app.post("/api/tarot/personalized-reading", async (req, res) => {
    try {
      const { userQuestion, cardNames } = req.body;
      
      // Validation
      if (!userQuestion || !Array.isArray(cardNames) || cardNames.length !== 3) {
        return res.status(400).json({ 
          error: "사용자 질문과 3장의 카드 이름이 필요합니다." 
        });
      }

      // Use server-side function to avoid asset import issues
      const { generatePersonalizedReading } = await import("./personalized-reading.js");
      
      // Generate personalized reading
      const personalizedReading = generatePersonalizedReading(userQuestion, cardNames);
      
      res.json({ 
        reading: personalizedReading,
        userQuestion,
        cardNames
      });
    } catch (error) {
      console.error(`Error generating personalized reading: ${error}`);
      res.status(500).json({ error: "개인 맞춤 리딩 생성에 실패했습니다." });
    }
  });

  // Stripe payment route for one-time payments
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, plan } = req.body;
      
      if (!amount || amount < 100) {
        return res.status(400).json({ 
          error: "최소 결제 금액은 100원입니다." 
        });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount), // amount is already in KRW
        currency: "krw",
        metadata: {
          plan: plan || "타로 서비스",
        }
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id 
      });
    } catch (error: any) {
      console.error("Payment intent creation error:", error);
      res.status(500).json({ 
        error: "결제 준비 중 오류가 발생했습니다: " + error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

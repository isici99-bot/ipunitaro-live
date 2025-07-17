import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateAITarotReading } from "./openai-tarot";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate enhanced AI tarot interpretation
  app.post("/api/tarot/ai-interpretation", async (req, res) => {
    try {
      const { cards, userQuestion, situation } = req.body;
      
      if (!cards || !Array.isArray(cards) || cards.length < 3) {
        return res.status(400).json({ 
          error: "최소 3장의 카드 정보가 필요합니다." 
        });
      }

      const aiInterpretation = await generateAITarotReading(cards, userQuestion, situation);
      res.json({ interpretation: aiInterpretation });
    } catch (error) {
      console.error("AI 타로 해석 생성 오류:", error);
      res.status(500).json({ message: "AI 타로 해석을 생성할 수 없습니다." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

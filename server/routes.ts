import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateTarotInterpretation } from "./openai-tarot";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI 타로 해석 API (유일한 남은 기능)
  app.post("/api/tarot/ai-interpretation", async (req, res) => {
    try {
      const { cards, situation, userQuestion, isSubscribed, language } = req.body;
      
      if (!cards || !Array.isArray(cards) || cards.length === 0) {
        return res.status(400).json({ 
          message: "카드 정보가 필요합니다." 
        });
      }

      // AI 해석 생성 (모든 사용자에게 동일한 품질 제공)
      const interpretation = await generateTarotInterpretation({
        cards,
        situation: situation || 'general',
        userQuestion: userQuestion || '',
        isSubscribed: true, // 모든 사용자를 프리미엄으로 처리
        language: language || 'ko'
      });

      res.json({ interpretation });
    } catch (error: any) {
      console.error('AI 해석 생성 오류:', error);
      res.status(500).json({ 
        message: "해석 생성 중 오류가 발생했습니다.",
        error: error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
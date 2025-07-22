import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateAITarotReading } from "./openai-tarot";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function registerRoutes(app: Express): Promise<Server> {
  // PWA 아이콘 파일들에 대한 캐시 무효화 헤더 설정
  app.get('*.png', (req, res, next) => {
    if (req.path.includes('ipuni') || req.path.includes('icon') || req.path.includes('manifest')) {
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      res.set('ETag', '');
    }
    next();
  });
  
  app.get('/manifest.json', (req, res, next) => {
    res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    res.set('ETag', '');
    next();
  });

  app.get('/sw.js', (req, res, next) => {
    res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    res.set('ETag', '');
    next();
  });
  // Generate enhanced AI tarot interpretation
  app.post("/api/tarot/ai-interpretation", async (req, res) => {
    try {
      const { cards, userQuestion, situation, subscriptionTier = 'free' } = req.body;
      
      if (!cards || !Array.isArray(cards) || cards.length < 3) {
        return res.status(400).json({ 
          error: "최소 3장의 카드 정보가 필요합니다." 
        });
      }

      const aiInterpretation = await generateAITarotReading(cards, userQuestion, situation, subscriptionTier);
      res.json({ interpretation: aiInterpretation });
    } catch (error) {
      // AI 타로 해석 생성 오류 - 기본 해석 사용
      res.status(500).json({ message: "AI 타로 해석을 생성할 수 없습니다." });
    }
  });

  // Stripe 결제 인텐트 생성
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, tier, type = 'subscription' } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // 센트 단위로 변환
        currency: "krw",
        payment_method_types: ['card'],
        metadata: {
          tier: tier,
          service: type === 'onetime' ? 'tarot_onetime' : 'tarot_subscription',
          payment_type: type
        }
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res.status(500).json({ 
        message: "결제 인텐트 생성 실패: " + error.message 
      });
    }
  });

  // 결제 상태 확인
  app.post("/api/verify-payment", async (req, res) => {
    try {
      const { paymentIntentId } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        res.json({ 
          success: true, 
          tier: paymentIntent.metadata.tier,
          amount: paymentIntent.amount / 100
        });
      } else {
        res.json({ success: false, status: paymentIntent.status });
      }
    } catch (error: any) {
      res.status(500).json({ 
        message: "결제 확인 실패: " + error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

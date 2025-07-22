import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateAITarotReading } from "./openai-tarot";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function registerRoutes(app: Express): Promise<Server> {

  // Generate enhanced AI tarot interpretation
  app.post("/api/tarot/ai-interpretation", async (req, res) => {
    try {
      const { cards, userQuestion, situation, isSubscribed = false } = req.body;
      
      if (!cards || !Array.isArray(cards) || cards.length < 3) {
        return res.status(400).json({ 
          error: "최소 3장의 카드 정보가 필요합니다." 
        });
      }

      const aiInterpretation = await generateAITarotReading(cards, userQuestion, situation, isSubscribed);
      res.json({ interpretation: aiInterpretation });
    } catch (error) {
      // AI 해석 실패 시 기본 해석 생성
      const fallbackInterpretation = generateBasicInterpretation(req.body.cards, req.body.userQuestion, req.body.situation);
      res.json({ interpretation: fallbackInterpretation });
    }
  });

  // 기본 타로 해석 생성 함수
  function generateBasicInterpretation(cards: any[], userQuestion: string = '', situation: string = '') {
    const positions = ['과거', '현재', '미래', '결론'];
    let interpretation = '';
    
    if (userQuestion && userQuestion.trim()) {
      interpretation += `질문: ${userQuestion}\n\n`;
    }
    
    if (situation && situation.trim()) {
      interpretation += `상황: ${situation}\n\n`;
    }
    
    interpretation += '마음으로 전하는 메시지\n\n';
    
    cards.forEach((card, index) => {
      if (index < positions.length) {
        interpretation += `${positions[index]}: ${card.nameKo}\n`;
        interpretation += `${card.uprightMeaning}의 에너지가 작용하고 있습니다. `;
        interpretation += `이 시기에는 ${card.uprightInterpretation}\n\n`;
      }
    });
    
    interpretation += '종합 해석\n\n';
    interpretation += `현재 상황에서 ${cards[1]?.nameKo || '현재 카드'}가 보여주는 흐름을 따라가시면, `;
    interpretation += `${cards[2]?.nameKo || '미래 카드'}의 긍정적인 변화를 맞이하게 될 것입니다. `;
    interpretation += `과거의 경험을 바탕으로 현재를 잘 다스리시어 원하는 결과에 도달하시기를 바랍니다.`;
    
    return interpretation;
  }

  // Stripe 결제 인텐트 생성
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, tier, type = 'subscription' } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount), // 이미 원화 단위로 전달됨
        currency: "krw",
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          tier: tier || 'unknown',
          type: type || 'subscription',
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

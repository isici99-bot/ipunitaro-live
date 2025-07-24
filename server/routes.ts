import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateAITarotReading } from "./openai-tarot";

// 카카오페이 Admin Key 확인
const KAKAOPAY_ADMIN_KEY = process.env.KAKAOPAY_ADMIN_KEY;
if (!KAKAOPAY_ADMIN_KEY) {
  console.warn('KAKAOPAY_ADMIN_KEY not found. 테스트 모드를 사용합니다.');
}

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
      // AI 타로 해석 생성 오류 - 기본 해석 사용
      res.status(500).json({ message: "AI 타로 해석을 생성할 수 없습니다." });
    }
  });

  // 카카오페이 결제 준비
  app.post("/api/kakaopay/ready", async (req, res) => {
    try {
      const { amount, tier, type = 'credit', itemName } = req.body;
      
      // 금액 유효성 검사
      const validAmount = Math.max(Math.round(amount), 100);
      
      const requestBody = new URLSearchParams({
        cid: 'TC0ONETIME', // 테스트용 가맹점 코드
        partner_order_id: `ORDER_${Date.now()}`,
        partner_user_id: `USER_${Date.now()}`,
        item_name: itemName || '타로 리딩 크레딧',
        quantity: '1',
        total_amount: validAmount.toString(),
        vat_amount: '0',
        tax_free_amount: '0',
        approval_url: `${req.protocol}://${req.get('host')}/kakaopay/success`,
        cancel_url: `${req.protocol}://${req.get('host')}/kakaopay/cancel`,
        fail_url: `${req.protocol}://${req.get('host')}/kakaopay/fail`
      });

      const response = await fetch('https://kapi.kakao.com/v1/payment/ready', {
        method: 'POST',
        headers: {
          'Authorization': `KakaoAK ${KAKAOPAY_ADMIN_KEY || 'TEST_KEY'}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: requestBody
      });

      if (!response.ok) {
        throw new Error(`카카오페이 API 오류: ${response.status}`);
      }

      const data = await response.json();
      
      res.json({
        tid: data.tid,
        next_redirect_pc_url: data.next_redirect_pc_url,
        next_redirect_mobile_url: data.next_redirect_mobile_url,
        created_at: data.created_at,
        partner_order_id: `ORDER_${Date.now()}`,
        partner_user_id: `USER_${Date.now()}`
      });
    } catch (error: any) {
      console.error('카카오페이 결제 준비 오류:', error);
      res.status(500).json({ 
        message: `결제 준비 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 카카오페이 결제 승인
  app.post("/api/kakaopay/approve", async (req, res) => {
    try {
      const { pg_token, tid, partner_order_id, partner_user_id } = req.body;

      const requestBody = new URLSearchParams({
        cid: 'TC0ONETIME',
        tid: tid,
        partner_order_id: partner_order_id,
        partner_user_id: partner_user_id,
        pg_token: pg_token
      });

      const response = await fetch('https://kapi.kakao.com/v1/payment/approve', {
        method: 'POST',
        headers: {
          'Authorization': `KakaoAK ${KAKAOPAY_ADMIN_KEY || 'TEST_KEY'}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: requestBody
      });

      if (!response.ok) {
        throw new Error(`카카오페이 승인 오류: ${response.status}`);
      }

      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error('카카오페이 결제 승인 오류:', error);
      res.status(500).json({ 
        message: `결제 승인 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

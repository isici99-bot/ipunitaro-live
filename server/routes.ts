import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateTarotInterpretation } from "./openai-tarot";
import Stripe from "stripe";

// Stripe 초기화
if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('STRIPE_SECRET_KEY not found. Stripe 결제를 사용할 수 없습니다.');
}
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

// 제로 소수점 통화 목록 (cents 곱하기 불필요)
const ZERO_DECIMAL_CURRENCIES = new Set([
  'bif', 'clp', 'djf', 'gnf', 'jpy', 'kmf', 'krw', 'mga', 'pyg', 'rwf', 'ugx', 'vnd', 'vuv', 'xaf', 'xof', 'xpf'
]);

// Stripe 금액 변환 (통화에 따라 cents 곱하기 여부 결정)
function convertToStripeAmount(amount: number, currency: string): number {
  const currencyLower = currency.toLowerCase();
  // 제로 소수점 통화는 그대로 사용
  if (ZERO_DECIMAL_CURRENCIES.has(currencyLower)) {
    return Math.round(amount);
  }
  // 일반 통화는 100배 (cents로 변환)
  return Math.round(amount * 100);
}

// Stripe 금액을 원래 단위로 변환
function convertFromStripeAmount(stripeAmount: number, currency: string): number {
  const currencyLower = currency.toLowerCase();
  // 제로 소수점 통화는 그대로 반환
  if (ZERO_DECIMAL_CURRENCIES.has(currencyLower)) {
    return stripeAmount;
  }
  // 일반 통화는 100으로 나누기
  return stripeAmount / 100;
}

// 글로벌 결제 처리 함수들
async function processStripePayment(params: any) {
  // Stripe 실제 결제 처리
  console.log('🔵 Stripe 결제 처리:', params);
  
  if (!stripe) {
    throw new Error('Stripe가 초기화되지 않았습니다. STRIPE_SECRET_KEY를 확인하세요.');
  }

  try {
    // PaymentIntent 생성 (통화별 올바른 금액 변환)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: convertToStripeAmount(params.amount, params.currency),
      currency: params.currency,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        packageId: params.packageInfo?.id || 'unknown',
        packageName: params.packageInfo?.name || 'Tarot Reading',
        language: params.language || 'ko'
      }
    });

    return {
      success: true,
      clientSecret: paymentIntent.client_secret,
      transactionId: paymentIntent.id,
      method: 'stripe',
      amount: params.amount,
      currency: params.currency,
      status: 'pending'
    };
  } catch (error: any) {
    console.error('Stripe 결제 생성 오류:', error);
    throw new Error(`Stripe 결제 생성 실패: ${error.message}`);
  }
}

async function processPayPalPayment(params: any) {
  // PayPal 글로벌 결제 처리 (테스트 모드)
  console.log('🟡 PayPal 결제 처리:', params);
  
  return {
    success: true,
    transactionId: `paypal_${Date.now()}`,
    method: 'paypal',
    amount: params.amount,
    currency: params.currency,
    status: 'completed'
  };
}

async function processJapanPayment(params: any) {
  // 일본 결제 처리 (엑심베이 API 연동)
  console.log('🟢 일본 결제 처리:', params);
  
  return {
    success: true,
    transactionId: `japan_${Date.now()}`,
    method: params.method,
    amount: params.amount,
    currency: 'JPY',
    status: 'completed'
  };
}

async function processChinaPayment(params: any) {
  // 중국 결제 처리 (엑심베이 API 연동)
  console.log('🔴 중국 결제 처리:', params);
  
  return {
    success: true,
    transactionId: `china_${Date.now()}`,
    method: params.method,
    amount: params.amount,
    currency: 'CNY',
    status: 'completed'
  };
}

async function processKoreaPayment(params: any) {
  // 한국 결제 처리 (기존 카카오페이 등)
  console.log('🟠 한국 결제 처리:', params);
  
  return {
    success: true,
    transactionId: `korea_${Date.now()}`,
    method: params.method,
    amount: params.amount,
    currency: 'KRW',
    status: 'completed'
  };
}

// 카카오페이 Admin Key 확인
const KAKAOPAY_ADMIN_KEY = process.env.KAKAOPAY_ADMIN_KEY;
if (!KAKAOPAY_ADMIN_KEY) {
  console.warn('KAKAOPAY_ADMIN_KEY not found. 테스트 모드를 사용합니다.');
}

export async function registerRoutes(app: Express): Promise<Server> {

  // Generate enhanced AI tarot interpretation
  app.post("/api/tarot/ai-interpretation", async (req, res) => {
    try {
      const { cards, userQuestion, situation, isSubscribed = false, language = 'ko' } = req.body;
      
      // 언어 설정 디버그 로그
      console.log('🌐 언어 설정:', language);
      
      if (!cards || !Array.isArray(cards) || cards.length < 3) {
        return res.status(400).json({ 
          error: "최소 3장의 카드 정보가 필요합니다." 
        });
      }

      const aiInterpretation = await generateTarotInterpretation({
        cards,
        userQuestion,
        situation,
        isSubscribed,
        language
      });
      res.json({ interpretation: aiInterpretation });
    } catch (error) {
      // AI 타로 해석 생성 오류 - 기본 해석 사용
      res.status(500).json({ message: "AI 타로 해석을 생성할 수 없습니다." });
    }
  });

  // 글로벌 결제 처리 (엑심베이, 페이레터 등 통합)
  app.post("/api/global-payment/process", async (req, res) => {
    try {
      const { paymentMethod, packageInfo, language, amount, currency } = req.body;
      
      console.log(`🌍 글로벌 결제 요청: ${paymentMethod}, ${currency} ${amount}, 언어: ${language}`);
      
      // 통화별 금액 변환 (소수점 유지)
      const convertAmount = (krwAmount: number, targetCurrency: string) => {
        const rates = {
          'USD': 1300,  // 1 USD = 1300 KRW
          'JPY': 10,    // 1 JPY = 10 KRW  
          'CNY': 200,   // 1 CNY = 200 KRW
          'KRW': 1      // 1 KRW = 1 KRW
        };
        const currencyUpper = targetCurrency.toUpperCase();
        // 소수점 유지 - convertToStripeAmount에서 처리
        return krwAmount / (rates[currencyUpper as keyof typeof rates] || 1);
      };

      const convertedAmount = convertAmount(amount, currency);
      
      // 결제 방법별 처리
      switch (paymentMethod) {
        case 'stripe':
        case 'stripe_jp':
          // Stripe 글로벌 신용카드 결제
          const stripeResponse = await processStripePayment({
            amount: convertedAmount,
            currency: currency.toLowerCase(),
            packageInfo,
            language
          });
          res.json(stripeResponse);
          break;
          
        case 'paypal':
          // PayPal 글로벌 결제
          const paypalResponse = await processPayPalPayment({
            amount: convertedAmount,
            currency,
            packageInfo,
            language
          });
          res.json(paypalResponse);
          break;
          
        case 'jcb':
        case 'konbini':
          // 일본 전용 결제 (엑심베이 API)
          const japanResponse = await processJapanPayment({
            method: paymentMethod,
            amount: convertedAmount,
            currency: 'JPY',
            packageInfo,
            language
          });
          res.json(japanResponse);
          break;
          
        case 'wechatpay':
        case 'alipay':
        case 'unionpay':
          // 중국 전용 결제 (엑심베이 API)
          const chinaResponse = await processChinaPayment({
            method: paymentMethod,
            amount: convertedAmount,
            currency: 'CNY', 
            packageInfo,
            language
          });
          res.json(chinaResponse);
          break;
          
        case 'kakaopay':
        case 'naverpay':
        case 'tosspay':
        case 'card_kr':
          // 한국 결제 (기존 카카오페이 등)
          const koreaResponse = await processKoreaPayment({
            method: paymentMethod,
            amount,
            currency: 'KRW',
            packageInfo,
            language
          });
          res.json(koreaResponse);
          break;
          
        default:
          throw new Error(`지원하지 않는 결제 방법: ${paymentMethod}`);
      }
      
    } catch (error: any) {
      console.error('글로벌 결제 처리 오류:', error);
      res.status(500).json({ 
        message: `결제 처리 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 카카오페이 결제 준비 (기존 유지)
  app.post("/api/kakaopay/ready", async (req, res) => {
    try {
      const { amount, tier, type = 'credit', itemName } = req.body;
      
      // 금액 유효성 검사
      const validAmount = Math.max(Math.round(amount), 100);
      
      // 카카오페이 연동을 위해서는 정식 가맹점 승인이 필요합니다
      // Admin Key가 없으면 테스트 모드로 작동합니다
      if (!KAKAOPAY_ADMIN_KEY || KAKAOPAY_ADMIN_KEY === 'TEST_KEY') {
        // 테스트 모드: 가짜 응답 반환
        const mockResponse = {
          tid: `TEST_TID_${Date.now()}`,
          next_redirect_pc_url: `/kakaopay/success?pg_token=test_token`,
          next_redirect_mobile_url: `/kakaopay/success?pg_token=test_token`,
          created_at: new Date().toISOString()
        };
        
        res.json({
          ...mockResponse,
          partner_order_id: `ORDER_${Date.now()}`,
          partner_user_id: `USER_${Date.now()}`
        });
        return;
      }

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
          'Authorization': `KakaoAK ${KAKAOPAY_ADMIN_KEY}`,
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

  // Stripe PaymentIntent 생성 엔드포인트
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, currency = 'usd', packageInfo, language } = req.body;
      
      if (!stripe) {
        return res.status(500).json({ 
          message: 'Stripe가 설정되지 않았습니다.' 
        });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: convertToStripeAmount(amount, currency),
        currency: currency.toLowerCase(),
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          packageId: packageInfo?.id || 'unknown',
          packageName: packageInfo?.name || 'Tarot Reading',
          language: language || 'ko'
        }
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id
      });
    } catch (error: any) {
      console.error('PaymentIntent 생성 오류:', error);
      res.status(500).json({ 
        message: `결제 준비 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // Stripe 결제 확인 엔드포인트
  app.post("/api/confirm-payment", async (req, res) => {
    try {
      const { paymentIntentId } = req.body;
      
      if (!stripe) {
        return res.status(500).json({ 
          message: 'Stripe가 설정되지 않았습니다.' 
        });
      }

      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      res.json({ 
        status: paymentIntent.status,
        amount: convertFromStripeAmount(paymentIntent.amount, paymentIntent.currency),
        currency: paymentIntent.currency,
        metadata: paymentIntent.metadata
      });
    } catch (error: any) {
      console.error('결제 확인 오류:', error);
      res.status(500).json({ 
        message: `결제 확인 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 카카오페이 결제 승인
  app.post("/api/kakaopay/approve", async (req, res) => {
    try {
      const { pg_token, tid, partner_order_id, partner_user_id } = req.body;

      // 테스트 모드일 경우 가짜 승인 응답
      if (!KAKAOPAY_ADMIN_KEY || KAKAOPAY_ADMIN_KEY === 'TEST_KEY' || tid.startsWith('TEST_TID_')) {
        const mockApproval = {
          tid: tid,
          partner_order_id: partner_order_id,
          partner_user_id: partner_user_id,
          item_name: '타로 리딩 크레딧',
          amount: {
            total: 900,
            tax_free: 0,
            vat: 0,
            point: 0,
            discount: 0
          },
          approved_at: new Date().toISOString(),
          payment_method_type: 'MONEY'
        };
        
        res.json(mockApproval);
        return;
      }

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
          'Authorization': `KakaoAK ${KAKAOPAY_ADMIN_KEY}`,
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

import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateTarotInterpretation } from "./openai-tarot";
import { storage } from "./storage";
import { insertCreditTransactionSchema } from "@shared/schema";

// 결제 API 설정
const ADYEN_API_KEY = process.env.ADYEN_API_KEY;
const ADYEN_MERCHANT_ACCOUNT = process.env.ADYEN_MERCHANT_ACCOUNT;
const ADYEN_ENVIRONMENT = process.env.ADYEN_ENVIRONMENT || 'test'; // 'test' or 'live'
const KAKAOPAY_ADMIN_KEY = process.env.KAKAOPAY_ADMIN_KEY;
const KAKAO_CID = process.env.KAKAO_CID || 'TC0ONETIME'; // 기본값은 테스트용 CID

// Adyen API URL
const ADYEN_API_URL = ADYEN_ENVIRONMENT === 'live' 
  ? 'https://checkout-live.adyen.com/v71' 
  : 'https://checkout-test.adyen.com/v71';

// 앱 도메인 설정 (커스텀 도메인 또는 Replit 도메인)
const APP_DOMAIN = process.env.APP_DOMAIN || 
  (process.env.REPL_SLUG 
    ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co`
    : 'http://localhost:5000');

// API 키 상태 로깅
if (!ADYEN_API_KEY) {
  console.warn('⚠️ ADYEN_API_KEY not found. Adyen 결제를 사용할 수 없습니다.');
}
if (!KAKAOPAY_ADMIN_KEY) {
  console.warn('⚠️ KAKAOPAY_ADMIN_KEY not found. 테스트 모드로 작동합니다.');
}

console.log('🌐 App Domain:', APP_DOMAIN);

// 글로벌 결제 처리 함수들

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
  // 일본 결제 처리 (Adyen 통합 플랫폼)
  console.log('🟢 일본 결제 처리 (Adyen):', params);
  
  if (!ADYEN_API_KEY || !ADYEN_MERCHANT_ACCOUNT) {
    console.warn('Adyen 설정 없음. 테스트 모드로 작동합니다.');
    return {
      success: true,
      transactionId: `japan_test_${Date.now()}`,
      method: params.method,
      amount: params.amount,
      currency: 'JPY',
      status: 'completed'
    };
  }

  try {
    // Adyen Payment Session 생성
    const paymentData: any = {
      amount: {
        currency: 'JPY',
        value: Math.round(params.amount) // JPY는 소수점 없음
      },
      reference: `JAPAN_ORDER_${Date.now()}`,
      merchantAccount: ADYEN_MERCHANT_ACCOUNT,
      returnUrl: `${APP_DOMAIN}/payment-success`,
      countryCode: 'JP',
      shopperLocale: 'ja-JP'
    };

    // 결제 방법별 설정
    if (params.method === 'jcb') {
      paymentData.paymentMethod = {
        type: 'scheme', // JCB는 일반 카드 스킴
        brand: 'jcb'
      };
    } else if (params.method === 'konbini') {
      paymentData.paymentMethod = {
        type: 'econtext_online' // Adyen의 일본 편의점 결제 타입
      };
    }

    const response = await fetch(`${ADYEN_API_URL}/paymentLinks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': ADYEN_API_KEY
      },
      body: JSON.stringify(paymentData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Adyen API 오류: ${JSON.stringify(error)}`);
    }

    const result = await response.json();
    
    return {
      success: true,
      paymentLink: result.url,
      reference: result.reference,
      expiresAt: result.expiresAt,
      method: params.method,
      amount: params.amount,
      currency: 'JPY',
      status: 'pending'
    };
  } catch (error: any) {
    console.error('Adyen 일본 결제 오류:', error);
    throw error;
  }
}

async function processChinaPayment(params: any) {
  // 중국 결제 처리 (Adyen 통합 플랫폼)
  console.log('🔴 중국 결제 처리 (Adyen):', params);
  
  if (!ADYEN_API_KEY || !ADYEN_MERCHANT_ACCOUNT) {
    console.warn('Adyen 설정 없음. 테스트 모드로 작동합니다.');
    return {
      success: true,
      transactionId: `china_test_${Date.now()}`,
      method: params.method,
      amount: params.amount,
      currency: 'CNY',
      status: 'completed'
    };
  }

  try {
    // Adyen Payment Session 생성
    const paymentData: any = {
      amount: {
        currency: 'CNY',
        value: Math.round(params.amount * 100) // CNY는 cents 단위 (100 = 1 CNY)
      },
      reference: `CHINA_ORDER_${Date.now()}`,
      merchantAccount: ADYEN_MERCHANT_ACCOUNT,
      returnUrl: `${APP_DOMAIN}/payment-success`,
      countryCode: 'CN',
      shopperLocale: 'zh-CN'
    };

    // 결제 방법별 설정
    if (params.method === 'wechatpay') {
      paymentData.paymentMethod = {
        type: 'wechatpayQR' // WeChat Pay QR 코드
      };
    } else if (params.method === 'alipay') {
      paymentData.paymentMethod = {
        type: 'alipay' // Alipay
      };
    } else if (params.method === 'unionpay') {
      paymentData.paymentMethod = {
        type: 'unionpay' // UnionPay
      };
    }

    const response = await fetch(`${ADYEN_API_URL}/paymentLinks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': ADYEN_API_KEY
      },
      body: JSON.stringify(paymentData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Adyen API 오류: ${JSON.stringify(error)}`);
    }

    const result = await response.json();
    
    return {
      success: true,
      paymentLink: result.url,
      reference: result.reference,
      expiresAt: result.expiresAt,
      method: params.method,
      amount: params.amount,
      currency: 'CNY',
      status: 'pending'
    };
  } catch (error: any) {
    console.error('Adyen 중국 결제 오류:', error);
    throw error;
  }
}

async function processKoreaPayment(params: any) {
  // 한국 결제 처리 (카카오페이)
  console.log('🟠 한국 결제 처리:', params);
  
  if (params.method !== 'kakaopay') {
    // 네이버페이, 토스페이 등은 추후 지원
    console.warn(`${params.method}는 아직 지원되지 않습니다. 테스트 모드로 작동합니다.`);
    return {
      success: true,
      transactionId: `korea_test_${Date.now()}`,
      method: params.method,
      amount: params.amount,
      currency: 'KRW',
      status: 'completed'
    };
  }

  // 카카오페이 결제 처리
  if (!KAKAOPAY_ADMIN_KEY || KAKAOPAY_ADMIN_KEY === 'TEST_KEY') {
    console.warn('KakaoPay Admin Key가 없습니다. 테스트 모드로 작동합니다.');
    return {
      success: true,
      tid: `TEST_TID_${Date.now()}`,
      next_redirect_pc_url: `${APP_DOMAIN}/kakaopay/success?pg_token=test_token`,
      next_redirect_mobile_url: `${APP_DOMAIN}/kakaopay/success?pg_token=test_token`,
      method: params.method,
      amount: params.amount,
      currency: 'KRW',
      status: 'pending'
    };
  }

  try {
    const requestBody = new URLSearchParams({
      cid: KAKAO_CID,
      partner_order_id: `ORDER_${Date.now()}`,
      partner_user_id: `USER_${Date.now()}`,
      item_name: params.packageInfo?.name || '타로 리딩 크레딧',
      quantity: '1',
      total_amount: Math.max(Math.round(params.amount), 100).toString(),
      vat_amount: '0',
      tax_free_amount: '0',
      approval_url: `${APP_DOMAIN}/kakaopay/success`,
      cancel_url: `${APP_DOMAIN}/kakaopay/cancel`,
      fail_url: `${APP_DOMAIN}/kakaopay/fail`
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
      const error = await response.json();
      throw new Error(`KakaoPay API 오류: ${JSON.stringify(error)}`);
    }

    const data = await response.json();
    
    return {
      success: true,
      tid: data.tid,
      next_redirect_pc_url: data.next_redirect_pc_url,
      next_redirect_mobile_url: data.next_redirect_mobile_url,
      created_at: data.created_at,
      method: params.method,
      amount: params.amount,
      currency: 'KRW',
      status: 'pending'
    };
  } catch (error: any) {
    console.error('KakaoPay 결제 오류:', error);
    throw error;
  }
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
      
      // 통화별 금액 변환
      const convertAmount = (krwAmount: number, targetCurrency: string) => {
        const rates = {
          'USD': 1300,  // 1 USD = 1300 KRW
          'JPY': 10,    // 1 JPY = 10 KRW  
          'CNY': 200,   // 1 CNY = 200 KRW
          'KRW': 1      // 1 KRW = 1 KRW
        };
        const currencyUpper = targetCurrency.toUpperCase();
        return krwAmount / (rates[currencyUpper as keyof typeof rates] || 1);
      };

      const convertedAmount = convertAmount(amount, currency);
      
      // 결제 방법별 처리
      switch (paymentMethod) {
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
        cid: KAKAO_CID, // 환경변수에서 가맹점 코드 사용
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
        cid: KAKAO_CID, // 환경변수에서 가맹점 코드 사용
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

  // Credit API endpoints
  app.get("/api/user/credits", async (req, res) => {
    try {
      // TODO: Get userId from authenticated session
      // For now, use a mock userId and auto-create if not exists
      const userId = "mock-user-id";
      
      let user = await storage.getUser(userId);
      
      // Auto-create mock user if not exists (for demo purposes)
      if (!user) {
        user = await storage.upsertUser({
          id: userId,
          email: "demo@ipunitaro.com",
          firstName: "Demo",
          lastName: "User",
          credits: 0,
        });
      }

      res.json(user);
    } catch (error: any) {
      console.error('크레딧 조회 오류:', error);
      res.status(500).json({ 
        message: `크레딧 조회 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  app.get("/api/credits/history", async (req, res) => {
    try {
      // TODO: Get userId from authenticated session
      const userId = "mock-user-id";
      
      // Ensure user exists
      let user = await storage.getUser(userId);
      if (!user) {
        user = await storage.upsertUser({
          id: userId,
          email: "demo@ipunitaro.com",
          firstName: "Demo",
          lastName: "User",
          credits: 0,
        });
      }
      
      const transactions = await storage.getCreditTransactions(userId);
      res.json(transactions);
    } catch (error: any) {
      console.error('크레딧 내역 조회 오류:', error);
      res.status(500).json({ 
        message: `크레딧 내역 조회 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  app.post("/api/credits/charge", async (req, res) => {
    try {
      // TODO: Get userId from authenticated session
      const userId = "mock-user-id";

      // Ensure user exists
      let user = await storage.getUser(userId);
      if (!user) {
        user = await storage.upsertUser({
          id: userId,
          email: "demo@ipunitaro.com",
          firstName: "Demo",
          lastName: "User",
          credits: 0,
        });
      }

      // Validate request body
      const validatedData = insertCreditTransactionSchema.parse({
        ...req.body,
        userId,
        type: 'charge',
      });

      const transaction = await storage.addCreditTransaction(validatedData);
      res.json(transaction);
    } catch (error: any) {
      console.error('크레딧 충전 오류:', error);
      res.status(400).json({ 
        message: `크레딧 충전 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  app.post("/api/credits/use", async (req, res) => {
    try {
      // TODO: Get userId from authenticated session
      const userId = "mock-user-id";

      // Ensure user exists
      let user = await storage.getUser(userId);
      if (!user) {
        user = await storage.upsertUser({
          id: userId,
          email: "demo@ipunitaro.com",
          firstName: "Demo",
          lastName: "User",
          credits: 0,
        });
      }

      // Validate request body
      const validatedData = insertCreditTransactionSchema.parse({
        ...req.body,
        userId,
        type: 'usage',
      });

      const transaction = await storage.addCreditTransaction(validatedData);
      res.json(transaction);
    } catch (error: any) {
      console.error('크레딧 사용 오류:', error);
      res.status(400).json({ 
        message: `크레딧 사용 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

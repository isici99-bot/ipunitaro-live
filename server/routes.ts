import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateTarotInterpretation } from "./openai-tarot";
import { storage } from "./storage";
import { insertCreditTransactionSchema } from "@shared/schema";
import { registerPaidReading } from "./paid-reading";

// 결제 API 설정
const ADYEN_API_KEY = process.env.ADYEN_API_KEY;
const ADYEN_MERCHANT_ACCOUNT = process.env.ADYEN_MERCHANT_ACCOUNT;
const ADYEN_ENVIRONMENT = process.env.ADYEN_ENVIRONMENT || 'test'; // 'test' or 'live'
const KAKAO_ADMIN_KEY = process.env.KAKAO_ADMIN_KEY;
const KAKAO_SECRET_KEY = process.env.KAKAO_SECRET_KEY; // 신규 API용 Secret Key
const KAKAO_CID = process.env.KAKAO_CID || 'TC0ONETIME'; // 단건 결제용 CID
const KAKAO_CID_SUBSCRIPTION = process.env.KAKAO_CID_SUBSCRIPTION || 'TCSUBSCRIP'; // 정기결제용 CID

// 카카오페이 API 설정
const KAKAOPAY_API_URL = 'https://open-api.kakaopay.com';

// Adyen API URL
const ADYEN_API_URL = ADYEN_ENVIRONMENT === 'live' 
  ? 'https://checkout-live.adyen.com/v71' 
  : 'https://checkout-test.adyen.com/v71';

// 앱 도메인 설정 (개발/프로덕션 환경 분리)
let APP_DOMAIN = 'http://localhost:5000'; // 기본값: 개발 환경

if (process.env.NODE_ENV === 'production') {
  // 프로덕션: 실제 도메인 사용
  APP_DOMAIN = process.env.APP_DOMAIN || 'https://ipunitaro.com';
} else if (process.env.NODE_ENV === 'development') {
  // 개발: 로컬 호스트 사용
  APP_DOMAIN = 'http://localhost:5000';
} else if (process.env.REPL_SLUG && process.env.REPL_OWNER) {
  // Replit 배포 환경
  APP_DOMAIN = `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co`;
}

const normalizeDomain = (domain: string) => {
  const trimmed = domain.trim().replace(/\/+$/, '');
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withProtocol.replace(/^https:\/\/www\./i, 'https://');
};

const getPublicDomain = () => {
  const appDomain = process.env.APP_DOMAIN;
  const replitDomain = process.env.REPLIT_DOMAINS?.split(",")[0];

  if (process.env.NODE_ENV === 'production' && appDomain) {
    return normalizeDomain(appDomain);
  }

  if (replitDomain) {
    return normalizeDomain(replitDomain);
  }

  return normalizeDomain(appDomain || 'https://ipunitaro.com');
};

// 클라이언트 오류 자동 보고 수신 (프로덕션 디버깅용)
// 간단한 IP 기반 속도 제한 (분당 5회)
const clientErrorRateLimit = new Map<string, { count: number; resetAt: number }>();

export function registerClientErrorRoute(app: Express) {
  app.post("/api/client-error", (req, res) => {
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.ip || 'unknown';
    const now = Date.now();
    const entry = clientErrorRateLimit.get(ip);
    if (entry && now < entry.resetAt) {
      if (entry.count >= 5) {
        return res.status(429).json({ ok: false });
      }
      entry.count++;
    } else {
      clientErrorRateLimit.set(ip, { count: 1, resetAt: now + 60_000 });
      // 메모리 누수 방지: 맵이 커지면 만료된 항목 정리
      if (clientErrorRateLimit.size > 1000) {
        clientErrorRateLimit.forEach((v, k) => {
          if (now >= v.resetAt) clientErrorRateLimit.delete(k);
        });
      }
    }
    try {
      const { message, stack, componentStack, url, userAgent } = req.body || {};
      console.error("🔴 [클라이언트 오류 보고]", JSON.stringify({
        message: String(message || '').slice(0, 500),
        url: String(url || '').slice(0, 300),
        userAgent: String(userAgent || '').slice(0, 200),
        stack: String(stack || '').slice(0, 1500),
        componentStack: String(componentStack || '').slice(0, 1000),
      }));
    } catch (e) {
      // 무시
    }
    res.json({ ok: true });
  });
}

// KakaoPay 콜백 도메인 (항상 등록된 도메인 사용)
// KakaoPay는 등록된 도메인만 approval_url에 허용
// 개발 환경에서는 pg_token이 없어도 localStorage로 처리됨
const KAKAOPAY_CALLBACK_DOMAIN = getPublicDomain();

// API 키 상태 로깅
if (!ADYEN_API_KEY) {
  console.warn('⚠️ ADYEN_API_KEY not found. Adyen 결제를 사용할 수 없습니다.');
}
if (!KAKAO_ADMIN_KEY) {
  console.warn('⚠️ KAKAO_ADMIN_KEY not found. 카카오페이 테스트 모드로 작동합니다.');
}

console.log('🌐 App Domain:', APP_DOMAIN);
console.log('🔗 KakaoPay Callback Domain:', KAKAOPAY_CALLBACK_DOMAIN);
console.log('🌍 REPLIT_DOMAINS env:', process.env.REPLIT_DOMAINS || '(없음)');
console.log('🌍 APP_DOMAIN env:', process.env.APP_DOMAIN || '(없음)');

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
  if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY') {
    console.warn('KakaoPay Admin Key가 없습니다. 테스트 모드로 작동합니다.');
    return {
      success: true,
      tid: `TEST_TID_${Date.now()}`,
      next_redirect_pc_url: `${KAKAOPAY_CALLBACK_DOMAIN}/kakaopay/success?pg_token=test_token`,
      next_redirect_mobile_url: `${KAKAOPAY_CALLBACK_DOMAIN}/kakaopay/success?pg_token=test_token`,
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
      approval_url: `${KAKAOPAY_CALLBACK_DOMAIN}/kakaopay/success`,
      cancel_url: `${KAKAOPAY_CALLBACK_DOMAIN}/kakaopay/cancel`,
      fail_url: `${KAKAOPAY_CALLBACK_DOMAIN}/kakaopay/fail`
    });

    const response = await fetch('https://kapi.kakao.com/v1/payment/ready', {
      method: 'POST',
      headers: {
        'Authorization': `KakaoAK ${KAKAO_ADMIN_KEY}`,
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


const getCallbackDomain = (req: any) => {
  const host = req.get('host') || req.get('x-forwarded-host');
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  if (host) {
    return normalizeDomain(`${proto}://${host}`);
  }
  return KAKAOPAY_CALLBACK_DOMAIN;
};

export async function registerRoutes(app: Express): Promise<Server> {
  registerPaidReading(app);

  // 클라이언트 오류 자동 보고 라우트 등록
  registerClientErrorRoute(app);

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
      // 해외 결제는 아직 출시 전입니다. 기존 개발용 결제 성공 처리가
      // 실제 결제 없이 이용권을 발급하지 않도록 서버에서도 차단합니다.
      return res.status(503).json({
        success: false,
        message: "International payments are not available yet.",
      });

      const { paymentMethod, language, currency } = req.body;

      // 서버측 상품 강제: 단건 상품(₩1,900)만 판매 (클라이언트 금액/상품 정보 신뢰하지 않음)
      if (req.body?.packageInfo?.type === 'subscription' || req.body?.type === 'subscription') {
        return res.status(410).json({ message: '구독 서비스가 종료되었습니다. 단건 결제만 이용 가능합니다.' });
      }
      const amount = 1900; // KRW 고정
      const packageInfo = { id: 'credit-1', type: 'credit', name: '타로 리딩 1회', price: amount };

      console.log(`🌍 글로벌 결제 요청: ${paymentMethod}, ${currency} (서버 고정 ₩${amount}), 언어: ${language}`);
      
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

  // 카카오페이 결제 준비 (신규 API)
  app.post("/api/kakaopay/ready", async (req, res) => {
    try {
      const callbackDomain = getCallbackDomain(req);
      console.log('🔗 결제 콜백 도메인:', callbackDomain);

      // 프론트엔드에서 보내는 필드 이름 매핑
      const { amount, price, tier, type = 'credit', itemName, name } = req.body;

      // 서버측 상품 화이트리스트 (클라이언트 금액을 신뢰하지 않음)
      // 구독 서비스 종료: 단건 결제(₩1,900)만 허용
      const ONE_TIME_PRODUCT = { amount: 1900, name: '타로 리딩 1회' };

      if (type === 'subscription') {
        return res.status(410).json({ message: '구독 서비스가 종료되었습니다. 단건 결제만 이용 가능합니다.' });
      }
      // 일회성 결제: 금액/상품명을 서버 정의 값으로 강제
      const validAmount: number = ONE_TIME_PRODUCT.amount;
      const finalItemName: string = ONE_TIME_PRODUCT.name;
      const orderId = `ORDER_${Date.now()}`;
      
      // 테스트 모드: 카카오페이 신규 API는 리다이렉트 없이 JSON 응답
      const sessionPayload = {
        orderId,
        tid: `TEST_TID_${Date.now()}`,
        partnerUserId: `USER_${Date.now()}`,
        itemName: finalItemName,
        amount: validAmount,
        type: type || 'credit'
      };

      if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY') {
        await storage.createPaymentSession(sessionPayload);
        const mockResponse = {
          tid: sessionPayload.tid,
          order_id: orderId,
          next_redirect_pc_url: `/kakaopay/success?pg_token=test_token`,
          next_redirect_mobile_url: `/kakaopay/success?pg_token=test_token`,
          next_redirect_app_url: `/kakaopay/success?pg_token=test_token`,
          created_at: new Date().toISOString()
        };
        
        res.json(mockResponse);
        return;
      }

      // Secret Key 확인 (신규 API 필수)
      const secretKey = KAKAO_SECRET_KEY || KAKAO_ADMIN_KEY;
      if (!secretKey) {
        throw new Error('KAKAO_SECRET_KEY가 설정되지 않았습니다.');
      }

      // 신규 API 요청 본문 (JSON 형식)
      const requestBody = {
        cid: KAKAO_CID,
        partner_order_id: orderId,
        partner_user_id: `USER_${Date.now()}`,
        item_name: finalItemName,
        quantity: 1,
        total_amount: validAmount,
        tax_free_amount: 0,
        approval_url: `${callbackDomain}/kakaopay/success?order_id=${orderId}`,
        cancel_url: `${callbackDomain}/kakaopay/cancel`,
        fail_url: `${callbackDomain}/kakaopay/fail`
      };

      console.log('카카오페이 신규 API 결제 준비 요청:', {
        cid: KAKAO_CID,
        amount: validAmount,
        orderId
      });
      
      // 신규 API 엔드포인트: https://open-api.kakaopay.com/online/v1/payment/ready
      const response = await fetch(`${KAKAOPAY_API_URL}/online/v1/payment/ready`, {
        method: 'POST',
        headers: {
          'Authorization': `SECRET_KEY ${secretKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error('카카오페이 신규 API 오류 응답:', data);
        throw new Error(`카카오페이 API 오류: ${response.status} - ${data.error_description || data.msg || JSON.stringify(data)}`);
      }

      // Store session data server-side
      await storage.createPaymentSession({
        orderId,
        tid: data.tid,
        partnerUserId: requestBody.partner_user_id,
        itemName: finalItemName,
        amount: validAmount,
        type: type || 'credit'
      });
      
      console.log('카카오페이 결제 준비 성공 - 전체 응답:', JSON.stringify(data, null, 2));
      
      res.json({
        tid: data.tid,
        order_id: orderId,
        next_redirect_pc_url: data.next_redirect_pc_url,
        next_redirect_mobile_url: data.next_redirect_mobile_url,
        next_redirect_app_url: data.next_redirect_app_url,
        created_at: data.created_at
      });
    } catch (error: any) {
      console.error('카카오페이 결제 준비 오류:', error);
      res.status(500).json({ 
        message: `결제 준비 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 카카오페이 결제 승인 (신규 API)
  app.post("/api/kakaopay/approve", async (req, res) => {
    try {
      const { pg_token, tid, order_id } = req.body;

      // 1. Recover session data if tid is missing but order_id is present
      let finalTid = tid;
      let sessionData = null;

      if (order_id) {
        sessionData = await storage.getPaymentSession(order_id);
        if (sessionData && !finalTid) {
          finalTid = sessionData.tid;
        }
      }

      if (!finalTid) {
        return res.status(400).json({ message: "결제 정보(TID)를 찾을 수 없습니다." });
      }

      // 테스트 모드일 경우 가짜 승인 응답
      if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY' || finalTid.startsWith('TEST_TID_')) {
        const mockApproval = {
          tid: finalTid,
          status: 'SUCCESS',
          approved_at: new Date().toISOString(),
          amount: {
            total: sessionData?.amount || 900,
            tax_free: 0,
            vat: 0
          }
        };
        
        res.json(mockApproval);
        return;
      }

      // Secret Key 확인
      const secretKey = KAKAO_SECRET_KEY || KAKAO_ADMIN_KEY;
      if (!secretKey) {
        throw new Error('KAKAO_SECRET_KEY가 설정되지 않았습니다.');
      }

      // 승인에는 ready 때 사용한 partner_order_id / partner_user_id가 반드시 필요
      if (!sessionData) {
        return res.status(400).json({ message: "결제 세션 정보를 찾을 수 없습니다. 다시 결제를 시도해 주세요." });
      }

      // 신규 API 요청 본문 (JSON 형식)
      const requestBody = {
        cid: KAKAO_CID,
        tid: finalTid,
        partner_order_id: sessionData.orderId,
        partner_user_id: sessionData.partnerUserId,
        pg_token: pg_token
      };

      console.log('카카오페이 신규 API 결제 승인 요청:', { tid: finalTid, cid: KAKAO_CID, orderId: sessionData.orderId });

      // 신규 API 엔드포인트: https://open-api.kakaopay.com/online/v1/payment/approve
      const response = await fetch(`${KAKAOPAY_API_URL}/online/v1/payment/approve`, {
        method: 'POST',
        headers: {
          'Authorization': `SECRET_KEY ${secretKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('카카오페이 신규 API 오류 응답:', data);
        throw new Error(`카카오페이 승인 오류: ${response.status} - ${data.error_description || data.msg || JSON.stringify(data)}`);
      }

      if (order_id) {
        await storage.deletePaymentSession(order_id);
      }

      console.log('카카오페이 결제 승인 성공:', data.tid);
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

  // 서버측 신뢰 가능한 상품 정의 (일회성 결제 상품)
  // 충전형(포인트) 상품 없음 - 결제 즉시 서비스가 확정되는 일회성 상품만 판매
  const TOSS_PACKAGES: Record<string, { price: number; credits: number; name: string }> = {
    SINGLE_1: { price: 1900, credits: 1, name: "타로 리딩 1회" },
  };

  // Toss Payments 결제 승인 (PG 승인 후 활성화)
  app.post("/api/toss/confirm", async (req, res) => {
    try {
      const { paymentKey, orderId, amount, userId: bodyUserId, packageCode } = req.body;
      const userId = bodyUserId || "mock-user-id";

      // 1) 입력 검증
      if (!paymentKey || !orderId || typeof amount !== "number" || amount <= 0) {
        return res.status(400).json({ success: false, message: "결제 정보가 누락되었습니다." });
      }
      if (amount > 100000) {
        return res.status(400).json({ success: false, message: "1회 결제 한도(10만원)를 초과했습니다." });
      }

      // 2) 서버측 패키지 검증 (클라이언트 신뢰 안 함)
      const pkg = TOSS_PACKAGES[packageCode];
      if (!pkg) {
        return res.status(400).json({ success: false, message: "유효하지 않은 패키지입니다." });
      }
      if (pkg.price !== amount) {
        return res.status(400).json({
          success: false,
          message: `결제 금액 불일치: 패키지(${pkg.price}) ≠ 요청(${amount})`,
        });
      }

      // 3) Idempotency: 이미 처리된 paymentKey면 기존 결과 반환 (재크레딧 방지)
      try {
        const existing = await storage.getCreditTransactionByPaymentId(paymentKey);
        if (existing) {
          return res.json({
            success: true,
            creditsAdded: existing.amount,
            balance: existing.balanceAfter,
            paymentKey,
            orderId,
            idempotent: true,
            message: "이미 승인된 결제입니다.",
          });
        }
      } catch (e) {
        console.warn("Idempotency lookup failed (continuing):", e);
      }

      // 4) Toss Secret Key 정책: 환경변수 필수 (auto-approve 차단)
      const TOSS_SECRET_KEY = process.env.TOSS_SECRET_KEY;
      const allowMockApprove =
        process.env.NODE_ENV !== "production" && process.env.TOSS_ALLOW_MOCK === "1";

      if (!TOSS_SECRET_KEY && !allowMockApprove) {
        return res.status(503).json({
          success: false,
          message: "결제 승인 키가 설정되지 않았습니다. 관리자에게 문의해 주세요.",
        });
      }

      let confirmResult: any;

      if (!TOSS_SECRET_KEY && allowMockApprove) {
        // 개발 환경 전용 mock (TOSS_ALLOW_MOCK=1 명시 필요)
        console.warn("[DEV MOCK] Toss confirm bypassed - this must NEVER run in production");
        confirmResult = {
          paymentKey, orderId, totalAmount: amount,
          status: "DONE", method: "MOCK",
          approvedAt: new Date().toISOString(),
        };
      } else {
        // 실제 Toss API 호출
        const auth = Buffer.from(`${TOSS_SECRET_KEY}:`).toString("base64");
        const tossRes = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
          method: "POST",
          headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
          body: JSON.stringify({ paymentKey, orderId, amount }),
        });
        confirmResult = await tossRes.json();
        if (!tossRes.ok || confirmResult.status !== "DONE") {
          return res.status(400).json({
            success: false,
            message: confirmResult.message || "Toss 결제 승인 실패",
            tossError: confirmResult,
          });
        }
        // Toss가 보고한 금액 vs 우리가 기대한 금액 재검증
        if (Number(confirmResult.totalAmount) !== amount) {
          return res.status(400).json({
            success: false,
            message: "결제 승인 금액이 요청 금액과 일치하지 않습니다.",
          });
        }
      }

      // 5) 사용자 생성/조회
      let user = await storage.getUser(userId);
      if (!user) {
        user = await storage.upsertUser({
          id: userId, email: "demo@ipunitaro.com",
          firstName: "Demo", lastName: "User", credits: 0,
        });
      }

      // 6) 서버측 패키지 기반 크레딧 적립 (클라이언트 credits 무시)
      const creditsToAdd = pkg.credits;
      const transaction = await storage.addCreditTransaction({
        userId,
        type: "charge",
        amount: creditsToAdd,
        balanceAfter: (user.credits || 0) + creditsToAdd,
        description: `Toss 결제 - ${pkg.name}`,
        packageCode,
        readingId: null,
        paymentId: paymentKey,
        paymentAmount: amount,
        paymentCurrency: "KRW",
      } as any);

      res.json({
        success: true,
        creditsAdded: creditsToAdd,
        balance: transaction.balanceAfter,
        paymentKey,
        orderId,
      });
    } catch (error: any) {
      console.error("Toss confirm error:", error);
      res.status(500).json({ success: false, message: error?.message || "결제 승인 중 오류" });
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

  // ========================================
  // 카카오페이 정기결제 API — 서비스 종료로 비활성화 (2026-08)
  // 아래 가드가 모든 /api/subscription/* 요청을 차단합니다.
  // 추후 재개하려면 이 가드를 제거하세요.
  // ========================================
  app.all(/^\/api\/subscription(?:\/.*)?$/, (_req, res) => {
    res.status(410).json({ message: '구독 서비스가 종료되었습니다. 단건 결제만 이용 가능합니다.' });
  });

  // 정기결제 최초 등록 요청 (위 가드로 인해 도달 불가)
  app.post("/api/subscription/ready", async (req, res) => {
    try {
      const callbackDomain = getCallbackDomain(req);
      const { planCode, userId } = req.body;
      
      const plans: Record<string, { name: string; price: number; credits: number }> = {
        MONTHLY: { name: '월간 구독 (30 크레딧)', price: 9900, credits: 30 },
        YEARLY: { name: '연간 구독 (400 크레딧)', price: 99000, credits: 400 },
      };
      
      const plan = plans[planCode];
      if (!plan) {
        return res.status(400).json({ message: '유효하지 않은 구독 플랜입니다.' });
      }

      const partnerOrderId = `SUB_${planCode}_${Date.now()}`;
      const partnerUserId = userId || 'mock-user-id';

      // 테스트 모드
      if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY') {
        console.log('🧪 정기결제 테스트 모드');
        const callbackDomain = getCallbackDomain(req);
        return res.json({
          tid: `TEST_SUB_TID_${Date.now()}`,
          next_redirect_app_url: `${callbackDomain}/subscription-success?test=true`,
          next_redirect_mobile_url: `${callbackDomain}/subscription-success?test=true`,
          next_redirect_pc_url: `${callbackDomain}/subscription-success?test=true`,
          android_app_scheme: '',
          ios_app_scheme: '',
          created_at: new Date().toISOString(),
          partner_order_id: partnerOrderId,
          partner_user_id: partnerUserId,
          plan_code: planCode,
        });
      }

      // Secret Key 확인
      const secretKey = KAKAO_SECRET_KEY || KAKAO_ADMIN_KEY;
      if (!secretKey) {
        return res.status(500).json({ message: 'KAKAO_SECRET_KEY가 설정되지 않았습니다.' });
      }

      // 신규 API 정기결제 요청 (JSON 형식)
      const requestBody = {
        cid: KAKAO_CID_SUBSCRIPTION,
        partner_order_id: partnerOrderId,
        partner_user_id: partnerUserId,
        item_name: plan.name,
        quantity: 1,
        total_amount: plan.price,
        tax_free_amount: 0,
        approval_url: `${callbackDomain}/subscription-success?partner_order_id=${partnerOrderId}`,
        cancel_url: `${callbackDomain}/subscription-cancel`,
        fail_url: `${callbackDomain}/subscription-fail`,
      };

      console.log('📝 카카오페이 신규 API 정기결제 요청:', {
        cid: KAKAO_CID_SUBSCRIPTION,
        partner_order_id: partnerOrderId,
        item_name: plan.name,
        total_amount: plan.price,
      });

      // 신규 API 정기결제: https://open-api.kakaopay.com/online/v1/payment/subscription
      const response = await fetch(`${KAKAOPAY_API_URL}/online/v1/payment/subscription`, {
        method: 'POST',
        headers: {
          'Authorization': `SECRET_KEY ${secretKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('카카오페이 정기결제 요청 오류:', errorText);
        throw new Error(`카카오페이 정기결제 요청 오류: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ 카카오페이 정기결제 준비 완료:', data);
      
      res.json({
        ...data,
        partner_order_id: partnerOrderId,
        partner_user_id: partnerUserId,
        plan_code: planCode,
      });
    } catch (error: any) {
      console.error('정기결제 준비 오류:', error);
      res.status(500).json({ 
        message: `정기결제 준비 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 정기결제 최초 승인 (SID 발급)
  app.post("/api/subscription/approve", async (req, res) => {
    try {
      const { pg_token, tid, partner_order_id, partner_user_id, plan_code } = req.body;
      
      // 테스트 모드
      if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY' || tid.startsWith('TEST_SUB_TID_')) {
        console.log('🧪 정기결제 승인 테스트 모드');
        const mockSid = `TEST_SID_${Date.now()}`;
        
        return res.json({
          aid: `TEST_AID_${Date.now()}`,
          tid: tid,
          sid: mockSid,
          cid: KAKAO_CID_SUBSCRIPTION,
          partner_order_id: partner_order_id,
          partner_user_id: partner_user_id,
          item_name: '구독 플랜',
          quantity: 1,
          amount: {
            total: 9900,
            tax_free: 0,
            vat: 900,
          },
          approved_at: new Date().toISOString(),
          next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
      }

      // Secret Key 확인
      const secretKey = KAKAO_SECRET_KEY || KAKAO_ADMIN_KEY;
      if (!secretKey) {
        return res.status(500).json({ message: 'KAKAO_SECRET_KEY가 설정되지 않았습니다.' });
      }

      // 신규 API 정기결제 승인 (JSON 형식)
      const requestBody = {
        cid: KAKAO_CID_SUBSCRIPTION,
        tid: tid,
        partner_order_id: partner_order_id,
        partner_user_id: partner_user_id,
        pg_token: pg_token,
      };

      console.log('📝 카카오페이 신규 API 정기결제 승인 요청');

      const response = await fetch(`${KAKAOPAY_API_URL}/online/v1/payment/approve`, {
        method: 'POST',
        headers: {
          'Authorization': `SECRET_KEY ${secretKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('카카오페이 정기결제 승인 오류:', errorText);
        throw new Error(`카카오페이 정기결제 승인 오류: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ 카카오페이 정기결제 승인 완료:', data);
      
      // SID 저장하고 구독 활성화
      // TODO: 실제 구독 데이터 저장
      
      res.json(data);
    } catch (error: any) {
      console.error('정기결제 승인 오류:', error);
      res.status(500).json({ 
        message: `정기결제 승인 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 정기결제 해지
  app.post("/api/subscription/cancel", async (req, res) => {
    try {
      const { sid } = req.body;
      
      // 테스트 모드
      if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY' || sid.startsWith('TEST_SID_')) {
        console.log('🧪 정기결제 해지 테스트 모드');
        return res.json({
          sid: sid,
          status: 'INACTIVE',
          inactivated_at: new Date().toISOString(),
        });
      }

      // Secret Key 확인
      const secretKey = KAKAO_SECRET_KEY || KAKAO_ADMIN_KEY;
      if (!secretKey) {
        return res.status(500).json({ message: 'KAKAO_SECRET_KEY가 설정되지 않았습니다.' });
      }

      // 신규 API 정기결제 비활성화 (JSON 형식)
      const requestBody = {
        cid: KAKAO_CID_SUBSCRIPTION,
        sid: sid,
      };

      const response = await fetch(`${KAKAOPAY_API_URL}/online/v1/payment/manage/subscription/inactive`, {
        method: 'POST',
        headers: {
          'Authorization': `SECRET_KEY ${secretKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('카카오페이 정기결제 해지 오류:', errorText);
        throw new Error(`카카오페이 정기결제 해지 오류: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ 카카오페이 정기결제 해지 완료:', data);
      
      res.json(data);
    } catch (error: any) {
      console.error('정기결제 해지 오류:', error);
      res.status(500).json({ 
        message: `정기결제 해지 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  // 정기결제 상태 조회
  app.post("/api/subscription/status", async (req, res) => {
    try {
      const { sid } = req.body;
      
      // 테스트 모드
      if (!KAKAO_ADMIN_KEY || KAKAO_ADMIN_KEY === 'TEST_KEY' || sid.startsWith('TEST_SID_')) {
        return res.json({
          sid: sid,
          status: 'ACTIVE',
          next_payment_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
      }

      // Secret Key 확인
      const secretKey = KAKAO_SECRET_KEY || KAKAO_ADMIN_KEY;
      if (!secretKey) {
        return res.status(500).json({ message: 'KAKAO_SECRET_KEY가 설정되지 않았습니다.' });
      }

      // 신규 API 정기결제 상태 조회 (JSON 형식)
      const requestBody = {
        cid: KAKAO_CID_SUBSCRIPTION,
        sid: sid,
      };

      const response = await fetch(`${KAKAOPAY_API_URL}/online/v1/payment/manage/subscription/status`, {
        method: 'POST',
        headers: {
          'Authorization': `SECRET_KEY ${secretKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('카카오페이 정기결제 상태 조회 오류:', errorText);
        throw new Error(`카카오페이 정기결제 상태 조회 오류: ${response.status}`);
      }

      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error('정기결제 상태 조회 오류:', error);
      res.status(500).json({ 
        message: `정기결제 상태 조회 중 오류가 발생했습니다: ${error.message}` 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

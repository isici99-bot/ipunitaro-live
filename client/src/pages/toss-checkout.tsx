import * as React from "react";
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Smartphone, Wallet } from "lucide-react";
import { TermsAndRefund } from "@/components/TermsAndRefund";
import { FOUR_CARD_READING, DEEP_READING, PRODUCTS, getEnabledProduct, isProductCode, type ProductCode } from "@shared/products";

declare global {
  interface Window {
    TossPaymentsV1?: (clientKey: string) => {
      requestPayment: (method: string, options: any) => Promise<void>;
    };
    TossPayments?: (clientKey: string) => {
      requestPayment: (method: string, options: any) => Promise<void>;
    };
  }
}


const PAYMENT_METHODS = [
  { id: "카드", label: "신용/체크카드", icon: CreditCard, desc: "모든 국내 카드사 지원", color: "from-blue-500 to-indigo-600" },
  { id: "토스페이", label: "토스페이", icon: Wallet, desc: "토스 앱으로 간편결제", color: "from-blue-400 to-cyan-500" },
  { id: "카카오페이", label: "카카오페이", icon: Smartphone, desc: "카카오톡으로 결제", color: "from-yellow-400 to-yellow-500" },
  { id: "네이버페이", label: "네이버페이", icon: Smartphone, desc: "네이버 아이디로 결제", color: "from-green-500 to-emerald-600" },
];

export default function TossCheckout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [pkg, setPkg] = React.useState<any>(null);
  const [selectedMethod, setSelectedMethod] = React.useState<string>("카드");
  const [isLoading, setIsLoading] = React.useState(false);
  const [agreed, setAgreed] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem("checkout_package");
    let parsed: any = null;
    if (stored) {
      try {
        parsed = JSON.parse(stored);
      } catch (e) {
        console.warn("checkout_package 데이터 손상, 기본 패키지 사용");
      }
    }
    // 상품 코드는 shared/products.ts 정의로 정규화합니다. 서버가 결제 금액과
    // 상품 코드를 다시 검증하므로 클라이언트의 가격을 신뢰하지 않습니다.
    const rawCode = parsed?.productCode ?? parsed?.code;
    const product = rawCode && isProductCode(rawCode) ? getEnabledProduct(rawCode) : FOUR_CARD_READING;
    const chosen = product ?? FOUR_CARD_READING;
    const deep = chosen.code === DEEP_READING.code;
    setPkg({
      code: chosen.code,
      productCode: chosen.code,
      name: chosen.name.ko,
      price: chosen.priceKrw,
      priceUsd: chosen.priceUsd,
      credits: chosen.credits,
      description: deep ? "7장 심층 스프레드 · 핵심 답변 · 흐름과 충돌 분석 · 실전 가이드" : "4장 스프레드 · 질문 맞춤 해석 · 전체 요약",
    });

    // 이전 페이지에서 선택한 결제수단이 있으면 미리 선택
    const preferred = localStorage.getItem("toss_preferred_method");
    if (preferred && PAYMENT_METHODS.some((m) => m.id === preferred)) {
      setSelectedMethod(preferred);
      localStorage.removeItem("toss_preferred_method");
    }
  }, []);

  const handlePay = async () => {
    if (!agreed) {
      toast({ title: "약관 동의 필요", description: "결제 진행을 위해 약관에 동의해 주세요.", variant: "destructive" });
      return;
    }
    const domesticToss = window.TossPaymentsV1 || window.TossPayments;
    if (!domesticToss) {
      toast({ title: "결제 모듈 로드 실패", description: "페이지를 새로고침 해주세요.", variant: "destructive" });
      return;
    }
    if (pkg.price > 100000) {
      toast({ title: "결제 한도 초과", description: "1회 결제 한도는 10만원입니다.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/toss/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productCode: pkg.code as ProductCode }),
      });
      const order = await response.json();
      if (!response.ok) throw new Error(order.message);
      const orderId = order.orderId;
      localStorage.setItem("toss_order_id", orderId);
      localStorage.setItem("toss_package", JSON.stringify({ ...pkg, code: order.productCode || pkg.code }));

      const tossPayments = domesticToss(order.clientKey);
      await tossPayments.requestPayment("카드", {
        ...(selectedMethod !== "카드" ? { easyPay: selectedMethod, flowMode: "DIRECT" } : {}),
        windowTarget: "self",
        amount: order.amount,
        orderId,
        orderName: order.orderName,
        customerName: "이푸니타로 고객",
        successUrl: `${window.location.origin}/toss/success`,
        failUrl: `${window.location.origin}/toss/fail`,
      });
    } catch (err: any) {
      console.error("Toss payment error:", err);
      toast({
        title: "결제 요청 실패",
        description: err?.message || "다시 시도해 주세요.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  if (!pkg) {
    return <div className="min-h-screen flex items-center justify-center">로딩 중…</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-amber-900 mb-2">💳 토스페이먼츠 결제</h1>
          <p className="text-gray-600 text-sm mb-6">안전한 PG 결제로 타로 리딩을 이용하세요.</p>
          <p className="text-sm text-gray-700 mb-4">
            비회원 이용권은 구매한 기기·브라우저에서 이용합니다. 쿠키 삭제나 시크릿 모드 사용을 피해주세요.
            결제 후 문제가 생기면 재결제하지 말고 영수증의 주문번호로 고객센터에 문의해 주세요.
          </p>

          <div className="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">상품</span>
              <span className="font-medium" data-testid="text-package-name">{pkg.name}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">이용 횟수</span>
              <span className="font-medium" data-testid="text-package-credits">🪙 {pkg.credits}개</span>
            </div>
            {pkg.description && (
              <p className="text-xs text-gray-600 mb-2">{pkg.description}</p>
            )}
            <div className="flex justify-between items-center pt-3 border-t border-amber-300">
              <span className="text-gray-900 font-bold">결제 금액</span>
              <span className="text-2xl font-bold text-amber-700" data-testid="text-package-price">
                ₩{pkg.price.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">※ 1회 결제 한도: 100,000원</p>
          </div>

          <h2 className="font-bold text-gray-900 mb-3">결제수단 선택</h2>
          <div className="grid grid-cols-1 gap-2 mb-6">
            {PAYMENT_METHODS.map((m) => {
              const Icon = m.icon;
              const isSelected = selectedMethod === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id)}
                  data-testid={`button-method-${m.id}`}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    isSelected ? "border-amber-500 bg-amber-50" : "border-gray-200 bg-white hover:border-amber-300"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-medium text-gray-900">{m.label}</div>
                    <div className="text-xs text-gray-500">{m.desc}</div>
                  </div>
                  {isSelected && <span className="text-amber-600 font-bold">✓</span>}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="font-bold text-gray-900 mb-3">📋 약관 및 환불 정책</h2>
          <div className="max-h-64 overflow-y-auto mb-4">
            <TermsAndRefund />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              data-testid="checkbox-terms-agreed"
              className="w-5 h-5 rounded accent-amber-600"
            />
            <span className="text-sm text-gray-700">
              위 서비스 약관 및 환불 규정에 동의합니다 (필수)
            </span>
          </label>
        </motion.div>

        <div className="flex gap-3">
          <Button
            onClick={() => setLocation("/")}
            variant="outline"
            data-testid="button-cancel"
            className="flex-1"
          >
            취소
          </Button>
          <Button
            onClick={handlePay}
            disabled={isLoading || !agreed}
            data-testid="button-pay"
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
          >
            {isLoading ? "결제 진행 중…" : `₩${pkg.price.toLocaleString()} 결제하기`}
          </Button>
        </div>
      </div>
    </div>
  );
}

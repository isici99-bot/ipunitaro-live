import * as React from "react";
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Check, CreditCard, Smartphone, Wallet } from "lucide-react";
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

  const selected = PAYMENT_METHODS.find((m) => m.id === selectedMethod) ?? PAYMENT_METHODS[0];
  const SelectedIcon = selected.icon;
  const priceText = `₩${pkg.price.toLocaleString()}`;

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-3 py-4 sm:py-8 break-keep">
      <div className="max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
          <header className="mb-3">
            <h1 className="text-lg sm:text-2xl font-bold text-amber-900 leading-tight">💳 토스페이먼츠 결제</h1>
            <p className="text-xs sm:text-sm text-gray-600">안전한 PG 결제로 타로 리딩을 이용하세요.</p>
          </header>

          {/* 상품명 · 금액 요약 */}
          <section className="bg-amber-50 rounded-xl border border-amber-200 px-3 py-2.5 sm:p-4 mb-3" data-testid="order-summary">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-bold text-amber-900 text-base sm:text-lg leading-snug min-w-0" data-testid="text-package-name">
                {pkg.name}
              </h2>
              <span className="text-xl sm:text-2xl font-bold text-amber-700 whitespace-nowrap" data-testid="text-package-price">
                {priceText}
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{pkg.description}</p>
            <p className="text-[11px] text-gray-500 mt-1">
              이용 횟수 <span className="font-medium text-gray-700" data-testid="text-package-credits">🪙 {pkg.credits}개</span>
              <span className="mx-1.5 text-gray-300">·</span>
              1회 결제 한도 100,000원
            </p>
          </section>

          {/* 결제수단 — 미리 선택된 수단을 표시하고, 누르면 바로 변경 */}
          <section className="mb-3" aria-labelledby="toss-method-heading">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h2 id="toss-method-heading" className="text-sm font-bold text-gray-900">결제수단</h2>
              <span className="text-xs text-amber-800 font-medium inline-flex items-center gap-1" data-testid="text-selected-method">
                <SelectedIcon className="w-3.5 h-3.5" />
                {selected.label} 선택됨
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2" data-testid="payment-methods">
              {PAYMENT_METHODS.map((m) => {
                const Icon = m.icon;
                const isSelected = selectedMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    aria-pressed={isSelected}
                    aria-label={`${m.label} — ${m.desc}`}
                    data-testid={`button-method-${m.id}`}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      isSelected
                        ? "border-amber-500 bg-amber-50 text-amber-900"
                        : "border-gray-200 bg-white text-gray-700 hover:border-amber-300"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-amber-700" : "text-gray-500"}`} />
                    <span className="whitespace-nowrap">{m.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-amber-700" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 필수 동의 — 자동 체크 없음 */}
          <label className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              data-testid="checkbox-terms-agreed"
              className="w-5 h-5 shrink-0 rounded accent-amber-600"
            />
            <span className="text-sm text-gray-800 leading-snug">
              위 서비스 약관 및 환불 규정에 동의합니다 <span className="font-semibold">(필수)</span>
            </span>
          </label>

          {/* 메인 결제 버튼 */}
          <Button
            onClick={handlePay}
            disabled={isLoading || !agreed}
            data-testid="button-pay"
            className="w-full h-12 mt-3 text-base font-bold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
          >
            {isLoading ? "결제 진행 중…" : `${priceText} 결제하기`}
          </Button>
          {!agreed && (
            <p className="text-[11px] text-gray-500 mt-1.5 text-center" data-testid="text-pay-hint">
              약관에 동의하면 결제 버튼이 활성화됩니다.
            </p>
          )}

          <div className="text-center mt-1.5">
            <button
              type="button"
              onClick={() => setLocation("/")}
              data-testid="button-cancel"
              className="text-xs text-gray-500 underline underline-offset-2 px-2 py-1 hover:text-gray-700"
            >
              취소
            </button>
          </div>

          {/* 3줄 핵심 요약 + 약관·환불 규정 전문 접기 (기본 닫힘) */}
          <div className="mt-3">
            <TermsAndRefund collapsible />
          </div>

          <p className="text-[11px] text-gray-500 mt-3 leading-relaxed">
            비회원 이용권은 구매한 기기·브라우저에서 이용합니다. 쿠키 삭제나 시크릿 모드 사용을 피해주세요.
            결제 후 문제가 생기면 재결제하지 말고 영수증의 주문번호로 고객센터에 문의해 주세요.
          </p>
        </motion.div>
      </div>
    </main>
  );
}

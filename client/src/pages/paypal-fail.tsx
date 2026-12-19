import { Link } from "wouter";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { localeHome, withLocale } from "@/lib/locale";

const COPY = {
  ko: {
    cancelled: "결제가 취소되었습니다",
    failed: "결제를 완료하지 못했습니다",
    noReading: "이 페이지에서는 리딩이 추가되지 않았습니다.",
    checkPaypal: "PayPal에 승인 또는 청구 내역이 보이면 다시 결제하기 전에 상태를 확인해 주세요.",
    retry: "다시 결제하기",
    home: "이푸니타로 홈으로 돌아가기",
    refund: "취소 및 환불 규정 보기",
  },
  en: {
    cancelled: "Payment cancelled",
    failed: "Payment could not be completed",
    noReading: "No reading has been added from this page.",
    checkPaypal: "If you see an authorization or charge in PayPal, please check its status before making another payment.",
    retry: "Try again",
    home: "Return to Ipuni Tarot",
    refund: "View refund policy",
  },
  ja: {
    cancelled: "決済がキャンセルされました",
    failed: "決済を完了できませんでした",
    noReading: "このページからリーディングは追加されていません。",
    checkPaypal: "PayPalに承認または請求の記録がある場合は、再度お支払いになる前に状態をご確認ください。",
    retry: "もう一度試す",
    home: "イプニタロのホームへ戻る",
    refund: "返金規定を見る",
  },
  zh: {
    cancelled: "支付已取消",
    failed: "支付未能完成",
    noReading: "此页面未添加任何解读。",
    checkPaypal: "如果你在 PayPal 中看到授权或扣款记录，请在再次付款前确认其状态。",
    retry: "重试",
    home: "返回伊普尼塔罗首页",
    refund: "查看退款政策",
  },
} as const;

export default function PayPalFail() {
  const { language } = useLanguage();
  const copy = COPY[language] ?? COPY.en;
  // Do not echo arbitrary query messages or treat a redirect as payment proof.
  const cancelled = new URLSearchParams(window.location.search).get("code") === "PAY_PROCESS_CANCELED";
  const retryHref = withLocale("/global-checkout", language);
  const homeHref = localeHome(language);
  const refundHref = withLocale("/refund-policy", language);
  return (
    <main className="min-h-[100dvh] flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4 py-10">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <XCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2 ghibli-title">{cancelled ? copy.cancelled : copy.failed}</h1>
        <p className="text-gray-600 mb-4">{copy.noReading}</p>
        <p className="text-sm text-gray-600 mb-6">{copy.checkPaypal}</p>
        <Link href={retryHref} className="inline-flex items-center justify-center w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 font-medium" data-testid="link-retry-checkout">
          {copy.retry}
        </Link>
        <Link href={homeHref} className="mt-3 inline-flex items-center justify-center w-full rounded-lg border border-amber-300 bg-amber-50 text-amber-900 px-4 py-3 font-medium" data-testid="link-return-home">
          {copy.home}
        </Link>
        <Link href={refundHref} className="mt-4 inline-block text-sm text-amber-700 underline hover:text-amber-900" data-testid="link-paypal-fail-refund">
          {copy.refund}
        </Link>
      </motion.section>
    </main>
  );
}

import * as React from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { TermsAndRefund } from "@/components/TermsAndRefund";
import { useLanguage } from "@/hooks/useLanguage";
import { localeHome } from "@/lib/locale";

const COPY = {
  ko: { back: "홈으로 돌아가기", title: "이용약관 및 환불규정" },
  en: { back: "Back to home", title: "Terms of Service and Refund Policy" },
  ja: { back: "ホームに戻る", title: "利用規約・返金規定" },
  zh: { back: "返回首页", title: "服务条款与退款政策" },
} as const;

export default function RefundPolicy() {
  const { language } = useLanguage();
  const copy = COPY[language] ?? COPY.ko;
  return (
    <div className="container mx-auto px-4 py-10 max-w-3xl">
      <Link
        href={localeHome(language)}
        className="inline-flex items-center gap-1 text-sm text-amber-700 dark:text-amber-400 hover:underline mb-6"
        data-testid="link-back-home"
      >
        <ArrowLeft className="w-4 h-4" />
        {copy.back}
      </Link>
      <h1 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-6" data-testid="text-refund-policy-title">
        {copy.title}
      </h1>
      <TermsAndRefund />
    </div>
  );
}

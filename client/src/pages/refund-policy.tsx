import * as React from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { TermsAndRefund } from "@/components/TermsAndRefund";

export default function RefundPolicy() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-3xl">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-amber-700 dark:text-amber-400 hover:underline mb-6"
        data-testid="link-back-home"
      >
        <ArrowLeft className="w-4 h-4" />
        홈으로 돌아가기
      </Link>
      <h1 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-6" data-testid="text-refund-policy-title">
        이용약관 및 환불규정
      </h1>
      <TermsAndRefund />
    </div>
  );
}

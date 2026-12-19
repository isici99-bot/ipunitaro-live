import * as React from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";
import { READING_UI_COPY } from "@/lib/reading-ui-copy";
import { withLocale } from "@/lib/locale";

type Copy = {
  summaryTitle: string;
  summary: [string, string, string];
  summaryLink: string;
  detailsLabel: string;
  serviceTitle: string;
  serviceBody: string;
  refundTitle: string;
  refundableTitle: string;
  refundable: [string, string, string];
  nonRefundableTitle: string;
  nonRefundable: [string, string, string];
  requestTitle: string;
  request: string;
  legal: string;
};

const COPY: Record<keyof typeof READING_UI_COPY, Copy> = {
  ko: {
    summaryTitle: "서비스 제공 기간 · 취소 및 환불 규정",
    summary: [
      "1회 결제 즉시 리딩 1회 제공 · 미이용 시 구매일로부터 1년 내 이용 가능",
      "리딩 미이용 시 결제 후 7일 이내 전액 환불 · 리딩 제공 완료 후에는 환불 불가",
      "환불 문의: isici99@ipuni.com · 02-2612-2062 (영업일 3~5일 처리)",
    ],
    summaryLink: "전체 약관·환불규정 보기",
    detailsLabel: "약관 및 환불 규정 전문 보기",
    serviceTitle: "서비스 제공 기간",
    serviceBody: "1회 결제 상품: 결제 즉시 타로 리딩 1회 서비스가 제공되며, 미이용 시 구매일로부터 1년 이내 이용 가능합니다.",
    refundTitle: "취소 및 환불 규정",
    refundableTitle: "1. 환불 가능 사항",
    refundable: [
      "결제 후 리딩 서비스 미이용 시: 7일 이내 전액 환불 가능",
      "환불은 반드시 결제했던 수단으로 처리됩니다",
      "환불 처리: 영업일 기준 3~5일 소요",
    ],
    nonRefundableTitle: "2. 환불 불가 사항",
    nonRefundable: [
      "리딩 서비스 제공이 완료된 경우 (디지털 콘텐츠 제공 개시)",
      "결제 후 7일 경과 시 (미이용 상품 제외)",
      "부당한 방법으로 서비스를 이용한 경우",
    ],
    requestTitle: "3. 환불 및 이의신청 방법",
    request: "고객센터 이메일(isici99@ipuni.com) 또는 전화(02-2612-2062)로 접수",
    legal: "전자상거래 등에서의 소비자보호에 관한 법률 제13조에 따라 명시된 이용조건입니다. 문의사항은 고객센터(isici99@ipuni.com, 02-2612-2062)로 연락 주시기 바랍니다.",
  },
  en: {
    summaryTitle: "Service period & refund policy",
    summary: [
      "One reading is delivered immediately after payment · valid for 1 year if unused",
      "Full refund within 7 days if unused · not refundable once the reading is delivered",
      "Contact: isici99@ipuni.com · 02-2612-2062 (refunds take 3–5 business days)",
    ],
    summaryLink: "Read the full terms and refund policy",
    detailsLabel: "View the full terms and refund policy",
    serviceTitle: "Service period",
    serviceBody: "One-time purchase: one tarot reading is provided immediately after payment. If unused, it remains available for 1 year from the purchase date.",
    refundTitle: "Cancellation and refund policy",
    refundableTitle: "1. Eligible for a refund",
    refundable: [
      "If the reading service is unused after payment: full refund within 7 days",
      "Refunds are always issued to the original payment method",
      "Refund processing: 3–5 business days",
    ],
    nonRefundableTitle: "2. Not eligible for a refund",
    nonRefundable: [
      "The reading service has been provided (digital content delivery has begun)",
      "7 days have passed since payment (other than unused products)",
      "The service was used in an unfair manner",
    ],
    requestTitle: "3. How to request a refund or raise a complaint",
    request: "Contact customer support by email (isici99@ipuni.com) or phone (02-2612-2062)",
    legal: "These terms are provided in accordance with Article 13 of the Act on Consumer Protection in Electronic Commerce, etc. For questions, please contact customer support (isici99@ipuni.com, 02-2612-2062).",
  },
  ja: {
    summaryTitle: "サービス提供期間・キャンセル・返金規定",
    summary: [
      "決済後すぐにリーディング1回分を提供 · 未使用なら購入日から1年間有効",
      "未使用なら決済後7日以内に全額返金 · リーディング提供後は返金不可",
      "お問い合わせ: isici99@ipuni.com · 02-2612-2062（返金処理：営業日3〜5日）",
    ],
    summaryLink: "利用規約・返金規定の全文を見る",
    detailsLabel: "利用規約・返金規定の全文を見る",
    serviceTitle: "サービス提供期間",
    serviceBody: "1回決済商品：決済後すぐにタロットリーディング1回分が提供され、未使用の場合は購入日から1年間ご利用いただけます。",
    refundTitle: "キャンセル・返金規定",
    refundableTitle: "1. 返金可能な場合",
    refundable: [
      "決済後、リーディング未使用の場合：7日以内に全額返金",
      "返金は必ず決済に使用した支払い方法へ行います",
      "返金処理：営業日3〜5日",
    ],
    nonRefundableTitle: "2. 返金不可の場合",
    nonRefundable: [
      "リーディングサービスが提供済みの場合（デジタルコンテンツの提供開始後）",
      "決済後7日が経過した場合（未使用商品を除く）",
      "不正な方法でサービスを利用した場合",
    ],
    requestTitle: "3. 返金・異議申し立ての方法",
    request: "カスタマーセンターのメール（isici99@ipuni.com）または電話（02-2612-2062）で受付",
    legal: "電子商取引等における消費者保護に関する法律第13条に基づき明記された利用条件です。ご不明な点はカスタマーセンター（isici99@ipuni.com、02-2612-2062）までお問い合わせください。",
  },
  zh: {
    summaryTitle: "服务提供期限与退款政策",
    summary: [
      "支付后立即提供一次解读 · 未使用时自购买日起1年内有效",
      "未使用时7天内全额退款 · 解读提供后不可退款",
      "联系方式: isici99@ipuni.com · 02-2612-2062（退款处理：3–5个工作日）",
    ],
    summaryLink: "查看完整条款与退款政策",
    detailsLabel: "查看完整条款与退款政策",
    serviceTitle: "服务提供期限",
    serviceBody: "单次购买商品：支付后立即提供一次塔罗解读服务；未使用时可在购买日起1年内使用。",
    refundTitle: "取消与退款政策",
    refundableTitle: "1. 可退款事项",
    refundable: [
      "支付后未使用解读服务：7天内可全额退款",
      "退款将始终退还至原支付方式",
      "退款处理：3–5个工作日",
    ],
    nonRefundableTitle: "2. 不可退款事项",
    nonRefundable: [
      "解读服务已提供（数字内容已开始交付）",
      "支付后已超过7天（未使用商品除外）",
      "以不正当方式使用服务",
    ],
    requestTitle: "3. 退款及异议申请方式",
    request: "请通过客服邮箱（isici99@ipuni.com）或电话（02-2612-2062）申请",
    legal: "本条款依据《电子商务等消费者保护法》第13条列明。如有疑问，请联系客服（isici99@ipuni.com，02-2612-2062）。",
  },
};

export const TermsAndRefund: React.FC<{ compact?: boolean; collapsible?: boolean }> = ({ compact = false, collapsible = false }) => {
  const { language } = useLanguage();
  const copy = COPY[language] ?? COPY.ko;
  const policyHref = withLocale("/refund-policy", language);
  const aiDisclosure = READING_UI_COPY[language].aiDisclosure;

  const summaryBlock = (
    <>
      <h2 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 shrink-0" />
        {copy.summaryTitle}
      </h2>
      <ul className="space-y-1 text-gray-700 dark:text-gray-300">
        {copy.summary.map((line) => <li key={line}>• {line}</li>)}
      </ul>
    </>
  );

  const fullPolicy = (
    <>
      <p className="text-gray-700 dark:text-gray-300" data-testid="generative-ai-disclosure">
        {aiDisclosure}
      </p>
      {/* 서비스 제공 기간 */}
      <div data-testid="service-period">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          {copy.serviceTitle}
        </h3>
        <div className="text-gray-700 dark:text-gray-300 space-y-1 ml-6">
          <p>• {copy.serviceBody}</p>
        </div>
      </div>

      {/* 취소 및 환불 규정 */}
      <div data-testid="refund-policy">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {copy.refundTitle}
        </h3>
        <div className="text-gray-700 dark:text-gray-300 space-y-2 ml-6">
          <div>
            <p className="font-medium">{copy.refundableTitle}</p>
            <ul className="ml-4 mt-1 space-y-1">
              {copy.refundable.map((line) => <li key={line}>• {line}</li>)}
            </ul>
          </div>
          <div>
            <p className="font-medium">{copy.nonRefundableTitle}</p>
            <ul className="ml-4 mt-1 space-y-1">
              {copy.nonRefundable.map((line) => <li key={line}>• {line}</li>)}
            </ul>
          </div>
          <div>
            <p className="font-medium">{copy.requestTitle}</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• {copy.request}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 전자상거래법 고지 */}
      <div className="pt-3 border-t border-amber-200 dark:border-gray-600">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {copy.legal}
        </p>
      </div>
    </>
  );

  if (collapsible) {
    return (
      <div className="bg-amber-50/70 dark:bg-gray-800/50 border border-amber-200 dark:border-gray-700 rounded-xl p-4 text-xs sm:text-sm" data-testid="checkout-policy-summary">
        {summaryBlock}
        <details className="group mt-3" data-testid="checkout-policy-details">
          <summary
            className="cursor-pointer list-none py-2 font-medium text-amber-800 underline underline-offset-2 hover:text-amber-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 [&::-webkit-details-marker]:hidden dark:text-amber-300"
            data-testid="checkout-policy-details-toggle"
          >
            {copy.detailsLabel} <span className="inline-block transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
          </summary>
          <div className="mt-3 space-y-4 border-t border-amber-200/70 pt-3 text-xs sm:text-sm dark:border-gray-700">
            {fullPolicy}
          </div>
        </details>
        <div className="mt-2">
          <Link href={policyHref} className="font-medium text-amber-800 underline hover:text-amber-950 dark:text-amber-300" data-testid="link-checkout-refund-policy">
            {copy.summaryLink}
          </Link>
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="bg-amber-50/70 dark:bg-gray-800/50 border border-amber-200 dark:border-gray-700 rounded-xl p-4 text-xs sm:text-sm" data-testid="checkout-policy-summary">
        {summaryBlock}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link href={policyHref} className="font-medium text-amber-800 underline hover:text-amber-950 dark:text-amber-300" data-testid="link-checkout-refund-policy">
            {copy.summaryLink}
          </Link>
          <span className="text-[11px] text-gray-500 dark:text-gray-400">{aiDisclosure}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-amber-50/50 dark:bg-gray-800/50 border border-amber-200 dark:border-gray-700 rounded-lg p-6 space-y-6 text-sm">
      {fullPolicy}
    </div>
  );
};

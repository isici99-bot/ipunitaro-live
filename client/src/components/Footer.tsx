import * as React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocation } from "wouter";
import { DAILY_FOOTER_COPY } from "@/lib/daily-footer-copy";
import { dailyLanguage } from "@/lib/daily-fortune-copy";
import { openAnalyticsSettings } from "@/components/analytics-consent";

const CONSENT_SETTINGS_LABEL: Record<string, string> = {
  ko: "분석 설정",
  en: "Analytics settings",
  ja: "アクセス解析の設定",
  zh: "分析设置",
};

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const [location] = useLocation();
  const isDaily = location === "/daily-fortune";
  const isReading = location === "/" || location === "/tarot-reading";
  const localized = DAILY_FOOTER_COPY[isDaily || isReading ? dailyLanguage(language) : "ko"];
  const copy = isReading ? {
    ...localized,
    company: DAILY_FOOTER_COPY.ko.company,
    owner: DAILY_FOOTER_COPY.ko.owner,
    address: DAILY_FOOTER_COPY.ko.address,
    ecommerceNumber: DAILY_FOOTER_COPY.ko.ecommerceNumber,
  } : localized;

  return (
    <footer className="bg-gradient-to-b from-amber-50/50 to-orange-50/50 dark:from-gray-900 dark:to-gray-800 border-t border-amber-200/30 dark:border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 text-sm text-gray-700 dark:text-gray-300">
          {/* 사업자 정보 */}
          <div className="space-y-2">
            <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-3">
              {copy.business}
            </h3>
            <div className="space-y-1">
              <p data-testid="company-name">
                <span className="font-medium">{copy.companyLabel}</span> {copy.company}
              </p>
              <p data-testid="ceo-name">
                <span className="font-medium">{copy.ownerLabel}</span> {copy.owner}
              </p>
              <p data-testid="business-address">
                <span className="font-medium">{copy.addressLabel}</span> {copy.address}
              </p>
              <p data-testid="business-number">
                <span className="font-medium">{copy.registration}</span> 877-17-02181
              </p>
              <p data-testid="ecommerce-registration-number">
                <span className="font-medium">{copy.ecommerce}</span> {copy.ecommerceNumber}
              </p>
              <p data-testid="phone-number">
                <span className="font-medium">{copy.phone}</span> 02-2612-2062
              </p>
              <p data-testid="email">
                <span className="font-medium">{copy.email}</span> isici99@ipuni.com
              </p>
            </div>
          </div>

          {/* 고객센터 */}
          <div className="space-y-2">
            <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-3">
              {copy.support}
            </h3>
            <div className="space-y-1">
              <p>{copy.hours}</p>
              <p>{copy.contactEmail} isici99@ipuni.com</p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href="/refund-policy"
                className="text-amber-700 dark:text-amber-400 hover:underline font-medium"
                data-testid="link-refund-policy"
              >
                {copy.policy}
              </a>
              {/* 방문 통계 동의 배너를 다시 여는 자리 (플로팅 버튼 없이) */}
              <button
                type="button"
                onClick={openAnalyticsSettings}
                className="text-amber-700 dark:text-amber-400 hover:underline font-medium"
                data-testid="link-analytics-settings"
              >
                {CONSENT_SETTINGS_LABEL[language] ?? CONSENT_SETTINGS_LABEL.ko}
              </button>
            </div>

            {/* 카드 의미 사전 (SEO 내부 링크). 한국어·영어 사전만 제공합니다. */}
            {(language === "ko" || language === "en") && (
              <div className="mt-3">
                <a
                  href={language === "ko" ? "/cards/" : "/en/cards/"}
                  className="text-amber-700 dark:text-amber-400 hover:underline font-medium"
                  data-testid="link-card-dictionary"
                >
                  {language === "ko" ? "타로 카드 78장 의미 사전" : "All 78 tarot card meanings"}
                </a>
              </div>
            )}
            
            <div className="mt-4 pt-4 border-t border-amber-200/30 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} ipunitaro.com. {isDaily || isReading ? copy.rights : "All rights reserved."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

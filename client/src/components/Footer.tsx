import * as React from "react";
import { useLanguage } from "@/hooks/useLanguage";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-b from-amber-50/50 to-orange-50/50 dark:from-gray-900 dark:to-gray-800 border-t border-amber-200/30 dark:border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 text-sm text-gray-700 dark:text-gray-300">
          {/* 사업자 정보 */}
          <div className="space-y-2">
            <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-3">
              사업자 정보
            </h3>
            <div className="space-y-1">
              <p data-testid="company-name">
                <span className="font-medium">상호명:</span> 석우타로
              </p>
              <p data-testid="ceo-name">
                <span className="font-medium">대표자명:</span> 김우석
              </p>
              <p data-testid="business-address">
                <span className="font-medium">사업장주소:</span> 서울시 마포구 월드컵로36길 14 416호
              </p>
              <p data-testid="business-number">
                <span className="font-medium">사업자등록번호:</span> 877-17-02181
              </p>
              <p data-testid="ecommerce-registration-number">
                <span className="font-medium">통신판매업신고번호:</span> 2025-서울마포-2128
              </p>
              <p data-testid="phone-number">
                <span className="font-medium">대표전화번호:</span> 02-2612-2062
              </p>
              <p data-testid="email">
                <span className="font-medium">대표이메일:</span> isici99@ipuni.com
              </p>
            </div>
          </div>

          {/* 고객센터 */}
          <div className="space-y-2">
            <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-3">
              고객센터
            </h3>
            <div className="space-y-1">
              <p>운영시간: 평일 10:00 - 18:00 (주말/공휴일 휴무)</p>
              <p>이메일: isici99@ipuni.com</p>
            </div>

            <div className="mt-4">
              <a
                href="/refund-policy"
                className="text-amber-700 dark:text-amber-400 hover:underline font-medium"
                data-testid="link-refund-policy"
              >
                이용약관 및 환불규정
              </a>
            </div>
            
            <div className="mt-4 pt-4 border-t border-amber-200/30 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} ipunitaro.com. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

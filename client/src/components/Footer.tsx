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
                <span className="font-medium">상호명:</span> 이푸니타로
              </p>
              <p data-testid="ceo-name">
                <span className="font-medium">대표자명:</span> [대표자명을 입력하세요]
              </p>
              <p data-testid="business-address">
                <span className="font-medium">사업장주소:</span> [사업장 주소를 입력하세요]
              </p>
              <p data-testid="business-number">
                <span className="font-medium">사업자등록번호:</span> [사업자등록번호를 입력하세요]
              </p>
              <p data-testid="phone-number">
                <span className="font-medium">대표전화번호:</span> [대표전화번호를 입력하세요]
              </p>
              <p data-testid="email">
                <span className="font-medium">대표이메일:</span> contact@ipunitaro.com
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
              <p>이메일: contact@ipunitaro.com</p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-amber-200/30 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} ipunitaro.com. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* 전자상거래법 고지 */}
        <div className="mt-6 pt-6 border-t border-amber-200/30 dark:border-gray-700">
          <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
            <p>
              이푸니타로는 통신판매중개자로서 통신판매의 당사자가 아니며, 
              상품의 예약, 이용 및 환불 등과 관련한 의무와 책임은 각 판매자에게 있습니다.
            </p>
            <p className="mt-2">
              전자상거래 등에서의 소비자보호에 관한 법률 제13조에 따라 
              서비스 이용약관 및 환불규정을 명시하고 있으며, 
              관련 문의사항은 고객센터를 통해 안내받으실 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

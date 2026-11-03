import * as React from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { READING_UI_COPY } from "@/lib/reading-ui-copy";

export const TermsAndRefund: React.FC = () => {
  const { language } = useLanguage();
  return (
    <div className="bg-amber-50/50 dark:bg-gray-800/50 border border-amber-200 dark:border-gray-700 rounded-lg p-6 space-y-6 text-sm">
      <p className="text-gray-700 dark:text-gray-300" data-testid="generative-ai-disclosure">
        {READING_UI_COPY[language].aiDisclosure}
      </p>
      {/* 서비스 제공 기간 */}
      <div data-testid="service-period">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          서비스 제공 기간
        </h3>
        <div className="text-gray-700 dark:text-gray-300 space-y-1 ml-6">
          <p>• <strong>1회 결제 상품:</strong> 결제 즉시 타로 리딩 1회 서비스가 제공되며, 미이용 시 <strong>구매일로부터 1년 이내</strong> 이용 가능합니다.</p>
        </div>
      </div>

      {/* 취소 및 환불 규정 */}
      <div data-testid="refund-policy">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          취소 및 환불 규정
        </h3>
        <div className="text-gray-700 dark:text-gray-300 space-y-2 ml-6">
          <div>
            <p className="font-medium">1. 환불 가능 사항</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• 결제 후 리딩 서비스 <strong>미이용 시: 7일 이내 전액 환불</strong> 가능</li>
              <li>• 환불은 반드시 <strong>결제했던 수단으로</strong> 처리됩니다</li>
              <li>• 환불 처리: 영업일 기준 3~5일 소요</li>
            </ul>
          </div>

          <div>
            <p className="font-medium">2. 환불 불가 사항</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• 리딩 서비스 제공이 완료된 경우 (디지털 콘텐츠 제공 개시)</li>
              <li>• 결제 후 7일 경과 시 (미이용 상품 제외)</li>
              <li>• 부당한 방법으로 서비스를 이용한 경우</li>
            </ul>
          </div>

          <div>
            <p className="font-medium">3. 환불 및 이의신청 방법</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• 고객센터 이메일(isici99@ipuni.com) 또는 전화(02-2612-2062)로 접수</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 전자상거래법 고지 */}
      <div className="pt-4 border-t border-amber-200 dark:border-gray-600">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          전자상거래 등에서의 소비자보호에 관한 법률 제13조에 따라 명시된 이용조건입니다. 
          문의사항은 고객센터(isici99@ipuni.com, 02-2612-2062)로 연락 주시기 바랍니다.
        </p>
      </div>
    </div>
  );
};

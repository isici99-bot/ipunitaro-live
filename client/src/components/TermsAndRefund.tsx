import * as React from "react";
import { AlertCircle, CheckCircle } from "lucide-react";

export const TermsAndRefund: React.FC = () => {
  return (
    <div className="bg-amber-50/50 dark:bg-gray-800/50 border border-amber-200 dark:border-gray-700 rounded-lg p-6 space-y-6 text-sm">
      {/* 서비스 제공 기간 */}
      <div data-testid="service-period">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          서비스 제공 기간
        </h3>
        <div className="text-gray-700 dark:text-gray-300 space-y-1 ml-6">
          <p>• 결제 즉시 크레딧이 충전되며, 충전된 크레딧은 <strong>구매일로부터 1년간 사용</strong> 가능합니다.</p>
          <p>• 정기결제의 경우, 매월 결제일에 자동으로 크레딧이 충전됩니다.</p>
          <p>• 구독 해지 시에도 잔여 크레딧은 유효기간까지 사용 가능합니다.</p>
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
            <p className="font-medium">1. 단건 구매 (크레딧)</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• 결제 후 크레딧 미사용 시: <strong>7일 이내 전액 환불</strong> 가능</li>
              <li>• 크레딧 일부 사용 시: 사용한 크레딧 차감 후 잔액 환불</li>
              <li>• 환불 계산: (전체 금액 - 사용 크레딧 비용) 환불</li>
              <li>• 환불 처리: 영업일 기준 3~5일 소요</li>
            </ul>
          </div>
          
          <div>
            <p className="font-medium">2. 정기결제 (구독)</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• 언제든지 <strong>구독 해지 가능</strong> (다음 결제일부터 미청구)</li>
              <li>• 해지 즉시 처리되며, 다음 결제가 발생하지 않습니다</li>
              <li>• 당월 이미 충전된 크레딧은 유효기간까지 사용 가능</li>
              <li>• 해지 방법: 마이페이지 &gt; 구독 관리 &gt; 해지하기</li>
              <li>• 부분 월 환불은 제공되지 않습니다</li>
            </ul>
          </div>

          <div>
            <p className="font-medium">3. 환불 불가 사항</p>
            <ul className="ml-4 mt-1 space-y-1">
              <li>• 크레딧을 모두 사용한 경우</li>
              <li>• 결제 후 7일 경과 시 (미사용 크레딧 제외)</li>
              <li>• 부당한 방법으로 서비스를 이용한 경우</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 정기결제 상세 조건 */}
      <div data-testid="subscription-terms">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          정기결제 상세 조건
        </h3>
        <div className="text-gray-700 dark:text-gray-300 space-y-1 ml-6">
          <p>• <strong>결제 방식:</strong> 매월 동일한 날짜에 자동 결제</p>
          <p>• <strong>결제 시기:</strong> 구독 시작일 기준, 매월 같은 날짜</p>
          <p>• <strong>취소 절차:</strong> 마이페이지에서 즉시 해지 가능, 별도 위약금 없음</p>
          <p>• <strong>이의신청:</strong> 고객센터 이메일(isici99@ipuni.com) 또는 전화(02-2612-2062)</p>
          <p>• <strong>결제 실패 시:</strong> 3회 재시도 후 자동 해지, 이메일 안내</p>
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

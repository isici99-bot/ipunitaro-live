import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";

export default function TossFail() {
  const [, setLocation] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  const message = params.get("message") || "결제가 취소되었거나 실패했습니다.";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
      >
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">결제 실패</h1>
        <p className="text-gray-600 mb-2" data-testid="text-fail-message">{message}</p>
        {code && <p className="text-xs text-gray-400 mb-6">에러 코드: {code}</p>}
        <div className="flex gap-3">
          <Button onClick={() => setLocation("/")} variant="outline" className="flex-1" data-testid="button-home">
            홈으로
          </Button>
          <Button
            onClick={() => setLocation("/toss-checkout")}
            className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white"
            data-testid="button-retry"
          >
            다시 결제
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

export default function TossSuccess() {
  const [, setLocation] = useLocation();
  const [status, setStatus] = React.useState<"loading" | "success" | "error">("loading");
  const [result, setResult] = React.useState<any>(null);
  const [errorMsg, setErrorMsg] = React.useState<string>("");

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentKey = params.get("paymentKey");
    const orderId = params.get("orderId");
    const amount = params.get("amount");

    if (!paymentKey || !orderId || !amount) {
      setStatus("error");
      setErrorMsg("결제 정보가 누락되었습니다.");
      return;
    }

    let pkg = null;
    try {
      const pkgRaw = localStorage.getItem("toss_package");
      pkg = pkgRaw ? JSON.parse(pkgRaw) : null;
    } catch (e) {
      console.warn("toss_package 데이터 손상, 무시하고 진행");
    }

    fetch("/api/toss/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentKey,
        orderId,
        amount: Number(amount),
        userId: "mock-user-id",
        packageCode: pkg?.code,
      }),
    })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok || !data.success) {
          throw new Error(data.message || "결제 승인에 실패했습니다.");
        }
        setResult(data);
        setStatus("success");
        localStorage.removeItem("toss_order_id");
        localStorage.removeItem("toss_package");
      })
      .catch((err) => {
        setStatus("error");
        setErrorMsg(err.message || "결제 승인 중 오류가 발생했습니다.");
      });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
      >
        {status === "loading" && (
          <>
            <Loader2 className="w-16 h-16 text-amber-500 animate-spin mx-auto mb-4" />
            <h1 className="text-xl font-bold text-gray-900 mb-2">결제 승인 중…</h1>
            <p className="text-gray-600 text-sm">잠시만 기다려 주세요.</p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" data-testid="icon-success" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">결제 완료!</h1>
            <p className="text-gray-600 mb-6">결제가 정상적으로 완료되었습니다. 지금 바로 리딩을 이용하실 수 있어요.</p>
            {result?.creditsAdded && (
              <div className="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-200">
                <p className="text-amber-700 font-bold text-lg" data-testid="text-credits-added">
                  🪙 타로 리딩 {result.creditsAdded}회 이용권
                </p>
                {result.balance != null && (
                  <p className="text-gray-700 text-sm mt-1">
                    남은 이용권: <strong>{result.balance}</strong>회
                  </p>
                )}
              </div>
            )}
            <Button
              onClick={() => setLocation("/")}
              data-testid="button-home"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white"
            >
              🐾 타로 보러 가기
            </Button>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" data-testid="icon-error" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">결제 승인 실패</h1>
            <p className="text-gray-600 mb-6" data-testid="text-error-message">{errorMsg}</p>
            <Button
              onClick={() => setLocation("/subscription")}
              data-testid="button-retry"
              className="w-full"
              variant="outline"
            >
              다시 시도
            </Button>
          </>
        )}
      </motion.div>
    </div>
  );
}

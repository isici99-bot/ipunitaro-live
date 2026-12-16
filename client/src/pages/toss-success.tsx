import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { FOUR_CARD_READING, DEEP_READING, getEnabledProduct, isProductCode, type ProductCode } from "@shared/products";

function syncTossReadingCredit(paymentKey: string, creditsAdded: number, productCode: ProductCode) {
  const product = getEnabledProduct(productCode) ?? FOUR_CARD_READING;
  const storageKey = "subscription_status";
  const transactionId = `toss:${paymentKey}`;

  let current: any = {
    dailyReadingsUsed: 0,
    maxDailyReadings: 1,
    isSubscribed: false,
    subscriptionType: "free",
    credits: 0,
    purchaseHistory: [],
  };

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) current = { ...current, ...JSON.parse(saved) };
  } catch {
    console.warn("subscription_status 데이터 손상, 새 이용권 정보로 복구합니다.");
  }

  const purchaseHistory = Array.isArray(current.purchaseHistory)
    ? current.purchaseHistory
    : [];

  // React 개발 모드의 중복 실행이나 성공 페이지 새로고침으로 이용권이
  // 두 번 더해지지 않도록 결제키 기준으로 한 번만 반영합니다.
  if (!purchaseHistory.some((purchase: any) => purchase.id === transactionId)) {
    current.credits = Math.max(0, Number(current.credits) || 0) + creditsAdded;
    current.purchaseHistory = [
      ...purchaseHistory,
      {
        id: transactionId,
        type: "credit",
        name: product.name.ko,
        price: product.priceKrw,
        purchaseDate: new Date().toISOString(),
      },
    ];
  }

  current.isSubscribed = false;
  current.subscriptionType = "free";
  current.maxDailyReadings = 1;
  delete current.subscriptionExpiryDate;
  localStorage.setItem(storageKey, JSON.stringify(current));
}

export default function TossSuccess() {
  const [, setLocation] = useLocation();
  const [status, setStatus] = React.useState<"loading" | "success" | "error">("loading");
  const [result, setResult] = React.useState<any>(null);
  const [errorMsg, setErrorMsg] = React.useState<string>("");
  const [productCode, setProductCode] = React.useState<ProductCode>("SINGLE_1");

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

    let pkg: any = null;
    try {
      const pkgRaw = localStorage.getItem("toss_package");
      pkg = pkgRaw ? JSON.parse(pkgRaw) : null;
    } catch (e) {
      console.warn("toss_package 데이터 손상, 무시하고 진행");
    }
    const storedCode = pkg?.productCode ?? pkg?.code;
    const chosenCode: ProductCode = storedCode && isProductCode(storedCode) ? storedCode : "SINGLE_1";
    setProductCode(chosenCode);

    fetch("/api/toss/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentKey,
        orderId,
        amount: Number(amount),
        productCode: chosenCode,
        packageCode: chosenCode,
      }),
    })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok || !data.success) {
          throw new Error(data.message || "결제 승인에 실패했습니다.");
        }
        const confirmedCode: ProductCode = data.productCode && isProductCode(data.productCode) ? data.productCode : chosenCode;
        setProductCode(confirmedCode);
        syncTossReadingCredit(paymentKey, data.creditsAdded, confirmedCode);
        window.dispatchEvent(new Event("reading-account-updated"));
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
            <p className="text-gray-600 mb-6">
              {productCode === DEEP_READING.code
                ? "결제가 정상적으로 완료되었습니다. 지금 바로 7장 심층 리딩을 시작해 보세요."
                : "결제가 정상적으로 완료되었습니다. 지금 바로 리딩을 이용하실 수 있어요."}
            </p>
            {result?.creditsAdded && (
              <div className="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-200">
                <p className="text-amber-700 font-bold text-lg" data-testid="text-credits-added">
                  🪙 {(getEnabledProduct(productCode) ?? FOUR_CARD_READING).name.ko} 이용권 {result.creditsAdded}회
                </p>
                {result.balance != null && (
                  <p className="text-gray-700 text-sm mt-1">
                    남은 이용권: <strong>{result.balance}</strong>회
                  </p>
                )}
              </div>
            )}
            <Button
              onClick={() => setLocation(productCode === DEEP_READING.code ? "/?startReading=1&product=DEEP_1" : "/?startReading=1")}
              data-testid="button-start-paid-reading"
              className={`w-full text-white ${productCode === DEEP_READING.code ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "bg-gradient-to-r from-amber-500 to-orange-500"}`}
            >
              {productCode === DEEP_READING.code ? "🐾 심층 리딩 시작하기" : "🐾 타로 보러 가기"}
            </Button>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" data-testid="icon-error" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">결제 승인 실패</h1>
            <p className="text-gray-600 mb-6" data-testid="text-error-message">{errorMsg}</p>
            <Button
              onClick={() => window.location.reload()}
              data-testid="button-retry"
              className="w-full"
              variant="outline"
            >
              같은 주문 승인 다시 확인
            </Button>
          </>
        )}
      </motion.div>
    </div>
  );
}

import * as React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { confirmPayPalPayment, paymentError } from "@/lib/paypal";

export default function PayPalSuccess() {
  const [status, setStatus] = React.useState<"loading" | "success" | "error">("loading");
  const [error, setError] = React.useState("");
  const [balance, setBalance] = React.useState<number | null>(null);

  React.useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const paymentKey = params.get("paymentKey");
    const orderId = params.get("orderId");
    const rawAmount = params.get("amount");
    const amount = Number(rawAmount);
    if (!paymentKey || !orderId || !rawAmount || !Number.isFinite(amount) || amount !== 1.99) {
      setError("The payment details are missing or invalid. We cannot verify this order.");
      setStatus("error");
      return () => { active = false; };
    }
    confirmPayPalPayment(paymentKey, orderId, amount).then(result => {
      if (!active) return;
      setBalance(result.balance);
      setStatus("success");
    }).catch(err => {
      if (!active) return;
      setError(paymentError(err, "We could not confirm your payment."));
      setStatus("error");
    });
    return () => { active = false; };
  }, []);

  return (
    <main className="min-h-[100dvh] flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4 py-10">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center" aria-live="polite">
        {status === "loading" && <>
          <div className="h-16 w-16 rounded-full bg-amber-100 animate-pulse mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2 ghibli-title">Confirming your payment…</h1>
          <p className="text-gray-600 text-sm">Please keep this page open. We’re checking your USD $1.99 payment with the server.</p>
          <p className="text-gray-600 text-sm mt-3">Do not make another payment while we check.</p>
        </>}
        {status === "success" && <>
          <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2 ghibli-title">Your reading is ready</h1>
          <p className="text-gray-600 mb-6">Your USD $1.99 payment is confirmed.</p>
          <div className="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-200">
            <p className="text-amber-800 font-semibold">One four-card tarot reading added</p>
            <p className="text-gray-700 text-sm mt-1">Available readings: {balance}</p>
          </div>
          <Link href="/?startReading=1" className="inline-flex items-center justify-center w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 font-medium">Start your reading</Link>
        </>}
        {status === "error" && <>
          <XCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2 ghibli-title">Payment not yet confirmed</h1>
          <p className="text-gray-600 mb-4 break-words" role="alert">{error}</p>
          <p className="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">Do not pay again. Your payment may already have been authorized. Reload this same page to check the same order, without starting a new payment.</p>
          <Button onClick={() => window.location.reload()} className="w-full" variant="outline">Check this order again</Button>
        </>}
      </motion.section>
    </main>
  );
}

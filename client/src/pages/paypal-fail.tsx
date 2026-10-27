import { Link } from "wouter";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

export default function PayPalFail() {
  // Do not echo arbitrary query messages or treat a redirect as payment proof.
  const cancelled = new URLSearchParams(window.location.search).get("code") === "PAY_PROCESS_CANCELED";
  return (
    <main className="min-h-[100dvh] flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4 py-10">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <XCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2 ghibli-title">{cancelled ? "Payment cancelled" : "Payment could not be completed"}</h1>
        <p className="text-gray-600 mb-4">No reading has been added from this page.</p>
        <p className="text-sm text-gray-600 mb-6">If you see an authorization or charge in PayPal, please check its status before making another payment.</p>
        <Link href="/" className="inline-flex items-center justify-center w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 font-medium">Return to Ipuni Tarot</Link>
      </motion.section>
    </main>
  );
}

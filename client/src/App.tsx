import * as React from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";

import TarotReading from "@/pages/tarot-reading";
import { CardGallery } from "@/pages/CardGallery";
import { DailyFortune } from "@/pages/DailyFortune";
import KakaoPayCheckout from "@/pages/kakaopay-checkout";
import GlobalCheckout from "@/pages/global-checkout";
import KakaoPaySuccess from "@/pages/kakaopay-success";
import KakaoPayCancel from "@/pages/kakaopay-cancel";
import KakaoPayFail from "@/pages/kakaopay-fail";
import TossCheckout from "@/pages/toss-checkout";
import TossSuccess from "@/pages/toss-success";
import TossFail from "@/pages/toss-fail";
import PaymentSuccess from "@/pages/payment-success";
import SubscriptionPage from "@/pages/subscription-page";
import SubscriptionSuccess from "@/pages/subscription-success";
import SubscriptionCancel from "@/pages/subscription-cancel";
import SubscriptionFail from "@/pages/subscription-fail";
import CreditHistory from "@/pages/credit-history";
import RefundPolicy from "@/pages/refund-policy";

import ErrorBoundary from "@/components/ErrorBoundary";
import NotFound from "@/pages/not-found";
import { Footer } from "@/components/Footer";

function Router() {
  return (
    <Switch>
      <Route path="/" component={TarotReading} />
      <Route path="/gallery" component={CardGallery} />
      <Route path="/daily-fortune" component={DailyFortune} />
      <Route path="/kakaopay-checkout" component={KakaoPayCheckout} />
      <Route path="/global-checkout" component={GlobalCheckout} />
      <Route path="/kakaopay/success" component={KakaoPaySuccess} />
      <Route path="/kakaopay/cancel" component={KakaoPayCancel} />
      <Route path="/kakaopay/fail" component={KakaoPayFail} />
      <Route path="/toss-checkout" component={TossCheckout} />
      <Route path="/toss/success" component={TossSuccess} />
      <Route path="/toss/fail" component={TossFail} />
      <Route path="/payment-success" component={PaymentSuccess} />
      <Route path="/subscription" component={SubscriptionPage} />
      <Route path="/subscription-success" component={SubscriptionSuccess} />
      <Route path="/subscription-cancel" component={SubscriptionCancel} />
      <Route path="/subscription-fail" component={SubscriptionFail} />
      <Route path="/credit-history" component={CreditHistory} />
      <Route path="/refund-policy" component={RefundPolicy} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <div className="flex flex-col min-h-screen">
          <Toaster />
          <div className="flex-1">
            <Router />
          </div>
          <Footer />
        </div>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

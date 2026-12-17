import * as React from "react";
import { Switch, Route, Redirect, Router as WouterRouter } from "wouter";
import { useLocalizedLocation } from "@/hooks/useLocalizedLocation";
import SeoHead from "@/components/seo-head";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";

import TarotReading from "@/pages/tarot-reading";
import { CardGallery } from "@/pages/CardGallery";
import { DailyFortune } from "@/pages/DailyFortune";
import KakaoPayCheckout from "@/pages/kakaopay-checkout";
import GlobalCheckout from "@/pages/global-checkout";
import PayPalSuccess from "@/pages/paypal-success";
import PayPalFail from "@/pages/paypal-fail";
import KakaoPaySuccess from "@/pages/kakaopay-success";
import KakaoPayCancel from "@/pages/kakaopay-cancel";
import KakaoPayFail from "@/pages/kakaopay-fail";
import TossCheckout from "@/pages/toss-checkout";
import TossSuccess from "@/pages/toss-success";
import TossFail from "@/pages/toss-fail";
import PaymentSuccess from "@/pages/payment-success";
import CreditHistory from "@/pages/credit-history";
import RefundPolicy from "@/pages/refund-policy";

import ErrorBoundary from "@/components/ErrorBoundary";
import NotFound from "@/pages/not-found";
import { Footer } from "@/components/Footer";

function Router() {
  return (
    <Switch>
      <Route path="/" component={TarotReading} />
      {/* 기존 해외 결제 완료 화면이 사용하던 주소도 리딩 시작 단계로 연결 */}
      <Route path="/tarot-reading">{() => <Redirect to="/?startReading=1" />}</Route>
      <Route path="/gallery" component={CardGallery} />
      <Route path="/daily-fortune" component={DailyFortune} />
      <Route path="/kakaopay-checkout" component={KakaoPayCheckout} />
      <Route path="/global-checkout" component={GlobalCheckout} />
      <Route path="/paypal-success" component={PayPalSuccess} />
      <Route path="/paypal-fail" component={PayPalFail} />
      <Route path="/kakaopay/success" component={KakaoPaySuccess} />
      <Route path="/kakaopay/cancel" component={KakaoPayCancel} />
      <Route path="/kakaopay/fail" component={KakaoPayFail} />
      <Route path="/toss-checkout" component={TossCheckout} />
      <Route path="/toss/success" component={TossSuccess} />
      <Route path="/toss/fail" component={TossFail} />
      <Route path="/payment-success" component={PaymentSuccess} />
      {/* 구독 서비스 종료: 기존 구독 URL은 모두 홈으로 리다이렉트 */}
      <Route path="/subscription">{() => <Redirect to="/" />}</Route>
      <Route path="/subscription-success">{() => <Redirect to="/" />}</Route>
      <Route path="/subscription-cancel">{() => <Redirect to="/" />}</Route>
      <Route path="/subscription-fail">{() => <Redirect to="/" />}</Route>
      <Route path="/credit-history" component={CreditHistory} />
      <Route path="/refund-policy" component={RefundPolicy} />

      <Route component={NotFound} />
    </Switch>
  );
}

import AnalyticsObserver from "@/components/analytics-observer";
import AnalyticsConsent from "@/components/analytics-consent";

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <div className="flex flex-col min-h-screen">
          <Toaster />
          <WouterRouter hook={useLocalizedLocation}>
            <AnalyticsObserver />
            <AnalyticsConsent />
            <SeoHead />
            <div className="flex-1">
              <Router />
            </div>
            <Footer />
          </WouterRouter>
        </div>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

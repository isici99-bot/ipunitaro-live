import React, { Suspense, lazy } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import ErrorBoundary from "@/components/ErrorBoundary";
import { PerformanceMonitor } from "@/components/performance-monitor";
import { AppPerformanceWrapper } from "@/components/app-performance-wrapper";
import { AndroidOptimizations } from "@/components/android-optimizations";

// Lazy load pages for code splitting
const TarotReading = lazy(() => import("@/pages/tarot-reading"));
const CardGallery = lazy(() => import("@/pages/CardGallery").then(m => ({ default: m.CardGallery })));
const DailyFortune = lazy(() => import("@/pages/DailyFortune").then(m => ({ default: m.DailyFortune })));
const KakaoPayCheckout = lazy(() => import("@/pages/kakaopay-checkout"));
const GlobalCheckout = lazy(() => import("@/pages/global-checkout"));
const AndroidCheckout = lazy(() => import("@/pages/android-checkout"));
const KakaoPaySuccess = lazy(() => import("@/pages/kakaopay-success"));
const KakaoPayCancel = lazy(() => import("@/pages/kakaopay-cancel"));
const KakaoPayFail = lazy(() => import("@/pages/kakaopay-fail"));
const PaymentSuccess = lazy(() => import("@/pages/payment-success"));
const SubscriptionPage = lazy(() => import("@/pages/subscription-page"));
const NotFound = lazy(() => import("@/pages/not-found"));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-amber-300 border-t-amber-600 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-amber-700 ghibli-text">페이지 로딩 중...</p>
    </div>
  </div>
);

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={TarotReading} />
        <Route path="/gallery" component={CardGallery} />
        <Route path="/daily-fortune" component={DailyFortune} />
        <Route path="/kakaopay-checkout" component={KakaoPayCheckout} />
        <Route path="/global-checkout" component={GlobalCheckout} />
        <Route path="/android-checkout" component={AndroidCheckout} />
        <Route path="/kakaopay/success" component={KakaoPaySuccess} />
        <Route path="/kakaopay/cancel" component={KakaoPayCancel} />
        <Route path="/kakaopay/fail" component={KakaoPayFail} />
        <Route path="/payment-success" component={PaymentSuccess} />
        <Route path="/subscription" component={SubscriptionPage} />

        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AndroidOptimizations>
        <AppPerformanceWrapper>
          <QueryClientProvider client={queryClient}>
            <Router />
            <Toaster />
            {/* 개발 모드에서만 성능 모니터 표시 */}
            {process.env.NODE_ENV === 'development' && (
              <Suspense fallback={null}>
                <PerformanceMonitor />
              </Suspense>
            )}
          </QueryClientProvider>
        </AppPerformanceWrapper>
      </AndroidOptimizations>
    </ErrorBoundary>
  );
}

export default App;

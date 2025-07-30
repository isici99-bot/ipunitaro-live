import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";

import TarotReading from "@/pages/tarot-reading";
import { CardGallery } from "@/pages/CardGallery";
import { DailyFortune } from "@/pages/DailyFortune";

import ErrorBoundary from "@/components/ErrorBoundary";

function NotFound() {
  return <div>Page not found</div>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={TarotReading} />
      <Route path="/gallery" component={CardGallery} />
      <Route path="/daily-fortune" component={DailyFortune} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // 앱 로딩 확인용 콘솔 로그
  console.log('🎯 App 컴포넌트 렌더링 시작');
  
  return (
    <div className="min-h-screen paper-texture watercolor-bg">
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <div className="p-8">
            <h1 className="text-4xl font-bold text-center mb-8 text-amber-800">
              이푸니타로 - 타로 카드 리딩
            </h1>
            <div className="text-center text-lg text-amber-700 mb-8">
              앱이 성공적으로 로드되었습니다!
            </div>
          </div>
          <Toaster />
          <Router />
        </QueryClientProvider>
      </ErrorBoundary>
    </div>
  );
}

export default App;

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
// import { Toaster } from "@/components/ui/toaster";

import TarotReading from "@/pages/tarot-reading-simple";
import { CardGallery } from "@/pages/CardGallery";
import { DailyFortune } from "@/pages/DailyFortune";

// import ErrorBoundary from "@/components/ErrorBoundary";
// import NotFound from "@/pages/not-found";

// Simple fallback components
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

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
    <div style={{ minHeight: '100vh', background: '#f3f4f6' }}>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          {/* <Toaster /> */}
          <Router />
        </QueryClientProvider>
      </ErrorBoundary>
    </div>
  );
}

export default App;

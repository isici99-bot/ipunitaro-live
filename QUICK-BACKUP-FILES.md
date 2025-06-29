# 핵심 파일 백업 (수동 복원용)

## 현재 작동 중인 핵심 파일들

### client/src/App.tsx (핵심 라우터)
```typescript
import { Route, Switch } from "wouter";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import ErrorBoundary from "@/components/ErrorBoundary";

import TarotReading from "@/pages/tarot-reading";
import CardGallery from "@/pages/card-gallery";
import ReadingHistory from "@/pages/reading-history";
import PersonalizedReading from "@/pages/personalized-reading";
import Checkout from "@/pages/checkout";
import PaymentPackages from "@/pages/payment-packages";
import Home from "@/pages/home";
import Landing from "@/pages/landing";

import NotFound from "@/pages/not-found";
import { useAuth } from "@/hooks/useAuth";

function Router() {
  return (
    <Switch>
      <Route path="/home" component={Home} />
      <Route path="/" component={TarotReading} />
      <Route path="/gallery" component={CardGallery} />
      <Route path="/reading-history" component={ReadingHistory} />
      <Route path="/personalized-reading" component={PersonalizedReading} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/packages" component={PaymentPackages} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
```

### client/src/hooks/useAuth.ts (수정된 인증)
```typescript
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
}

export function useAuth() {
  const [isLoading, setIsLoading] = useState(true);
  
  const { data: user, error } = useQuery({
    queryKey: ['/api/user'],
    retry: false,
    staleTime: 30000, // 30초
  });

  useEffect(() => {
    setIsLoading(false);
  }, [user, error]);

  const isAuthenticated = !!user && !error;
  
  console.log('Auth state:', { 
    isAuthenticated, 
    isLoading, 
    user: (user as User)?.email || 'no user' 
  });

  return {
    user: user || null,
    isLoading,
    isAuthenticated,
  };
}
```

### server/devAuth.ts (API 엔드포인트 포함)
```typescript
// /api/user 엔드포인트 추가됨
app.get("/api/user", (req, res) => {
  const session = req.session as any;
  
  if (!session.user || !session.user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now > session.user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = {
    id: session.user.claims.sub,
    email: session.user.claims.email,
    firstName: session.user.claims.first_name,
    lastName: session.user.claims.last_name,
    displayName: `${session.user.claims.first_name || ''} ${session.user.claims.last_name || ''}`.trim() || session.user.claims.email,
  };

  res.json(user);
});
```

## 백업본 만들기 완료 후
✅ Replit 상단 Fork 버튼으로 백업 생성
✅ 이 파일들로 수동 복원 가능
✅ 긴급복원 가이드 준비됨

이제 안심하고 업그레이드 작업을 진행할 수 있습니다!
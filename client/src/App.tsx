import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TarotReading from "@/pages/tarot-reading";
import CardGallery from "@/pages/card-gallery";
import ReadingHistory from "@/pages/reading-history";
import PersonalizedReading from "@/pages/personalized-reading";
import Checkout from "@/pages/checkout";
import PaymentPackages from "@/pages/payment-packages";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import ErrorBoundary from "@/components/ErrorBoundary";
import "@/utils/errorSuppression";

import NotFound from "@/pages/not-found";
import { useAuth } from "@/hooks/useAuth";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  // Debug logging
  console.log('Router state:', { isAuthenticated, isLoading, user: user?.email });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="ghibli-text text-amber-700">잠시만 기다려주세요...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/home" component={Landing} />
        </>
      ) : (
        <>
          <Route path="/home" component={Home} />
          <Route path="/" component={TarotReading} />
          <Route path="/gallery" component={CardGallery} />
          <Route path="/reading-history" component={ReadingHistory} />
          <Route path="/personalized-reading" component={PersonalizedReading} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/packages" component={PaymentPackages} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

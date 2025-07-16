import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TarotReading from "@/pages/tarot-reading";
import { CardGallery } from "@/pages/CardGallery";
import ReadingHistory from "@/pages/reading-history";
import PersonalizedReading from "@/pages/personalized-reading";
import Checkout from "@/pages/checkout";
import PaymentPackages from "@/pages/payment-packages";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import { DailyFortune } from "@/pages/DailyFortune";
import ErrorBoundary from "@/components/ErrorBoundary";
import "@/utils/errorSuppression";

import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/home" component={Home} />
      <Route path="/" component={TarotReading} />
      <Route path="/gallery" component={CardGallery} />
      <Route path="/reading-history" component={ReadingHistory} />
      <Route path="/personalized-reading" component={PersonalizedReading} />
      <Route path="/daily-fortune" component={DailyFortune} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/packages" component={PaymentPackages} />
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

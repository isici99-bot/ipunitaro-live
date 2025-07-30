import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import TarotReading from "@/pages/tarot-reading";
import { CardGallery } from "@/pages/CardGallery";
import { DailyFortune } from "@/pages/DailyFortune";
import NotFound from "@/pages/not-found";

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
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
        <Router />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}

export default App;
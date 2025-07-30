import { Switch, Route } from "wouter";
import TarotReading from "@/pages/tarot-reading";
import CardGallery from "@/pages/CardGallery";
import DailyFortune from "@/pages/DailyFortune";
import NotFound from "@/pages/not-found";
import ErrorBoundary from "@/components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <Switch>
        <Route path="/" component={TarotReading} />
        <Route path="/gallery" component={CardGallery} />
        <Route path="/daily-fortune" component={DailyFortune} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

export default App;
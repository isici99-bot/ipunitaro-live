import * as React from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";
import { trackAnalyticsPage } from "@/lib/analytics";

export default function AnalyticsObserver() {
  const [path] = useLocation();
  const { language } = useLanguage();
  React.useEffect(() => {
    const track = () => trackAnalyticsPage(path.split("?")[0], language);
    track();
    window.addEventListener("analytics-consent-changed", track);
    return () => window.removeEventListener("analytics-consent-changed", track);
  }, [path, language]);
  return null;
}

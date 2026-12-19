import * as React from "react";
import { Button } from "@/components/ui/button";
import { Link2, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { FUNNEL_COPY, type FunnelLanguage } from "@/lib/funnel-copy";
import { trackAnalyticsAction } from "@/lib/analytics";

interface ShareReadingProps {
  /** Card or reading name, used in the shared text. */
  cardName?: string;
  /** Path to share; defaults to the current page so a friend lands on the free draw. */
  path?: string;
  /** Hide the heading and tighten the buttons for the free-card result. */
  compact?: boolean;
}

function currentUrl(path?: string) {
  try {
    return `${window.location.origin}${path ?? window.location.pathname}`;
  } catch {
    return window.location.href;
  }
}

export default function ShareReading({ cardName, path, compact = false }: ShareReadingProps) {
  const { language } = useLanguage();
  const lang = (["ko", "en", "ja", "zh"] as const).includes(language as FunnelLanguage)
    ? (language as FunnelLanguage)
    : "ko";
  const copy = FUNNEL_COPY[lang].share;
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const shareText = cardName ? `${copy.text} — ${cardName}` : copy.text;

  const handleNativeShare = async () => {
    trackAnalyticsAction("share_click", language);
    const url = currentUrl(path);
    try {
      if (navigator.share) {
        await navigator.share({ title: "이푸니타로", text: shareText, url });
        return;
      }
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      setCopied(true);
      toast({ title: copy.copied });
    } catch (error) {
      // 사용자가 공유 시트를 닫은 경우는 실패가 아닙니다.
      if ((error as { name?: string })?.name === "AbortError") return;
      toast({ title: copy.fail, variant: "destructive" });
    }
  };

  const handleCopy = async () => {
    trackAnalyticsAction("share_click", language);
    try {
      await navigator.clipboard.writeText(`${shareText}\n${currentUrl(path)}`);
      setCopied(true);
      toast({ title: copy.copied });
    } catch {
      toast({ title: copy.fail, variant: "destructive" });
    }
  };

  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl(path))}`;

  const buttonClass = compact
    ? "rounded-full border-amber-300 bg-white/80 px-3 py-1.5 text-xs sm:text-sm text-amber-800 hover:bg-amber-50 h-auto"
    : "rounded-full border-amber-300 bg-white/80 text-amber-800 hover:bg-amber-50";
  const linkClass = compact
    ? "inline-flex items-center rounded-full border border-amber-300 bg-white/80 px-3 py-1.5 text-xs sm:text-sm text-amber-800 hover:bg-amber-50"
    : "inline-flex items-center rounded-full border border-amber-300 bg-white/80 px-4 py-2 text-sm text-amber-800 hover:bg-amber-50";

  return (
    <div className="text-center">
      {!compact && <h3 className="ghibli-title text-lg font-bold text-amber-800 mb-3">{copy.title}</h3>}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          onClick={handleNativeShare}
          variant="outline"
          className={buttonClass}
          data-testid="button-share"
        >
          <Share2 className="w-4 h-4 mr-1.5" />
          {copy.native}
        </Button>
        <Button
          onClick={handleCopy}
          variant="outline"
          className={buttonClass}
          data-testid="button-copy-link"
        >
          <Link2 className="w-4 h-4 mr-1.5" />
          {copied ? copy.copied : copy.copy}
        </Button>
        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackAnalyticsAction("share_click", language)}
          className={linkClass}
          data-testid="link-share-x"
        >
          {copy.x}
        </a>
      </div>
    </div>
  );
}

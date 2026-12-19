import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocation } from "wouter";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

type Consent = "granted" | "denied" | null;

// Small banner: appears until the visitor stores a choice, then stays out
// of the way. There is no floating settings button (removed at the owner's
// request); the footer "분석 설정" link reopens the same panel so a stored
// choice can still be changed at any time.
//
// On phones the banner sits in the normal page flow above the content so it
// never covers the home CTA buttons or the card artwork. On wider screens it
// remains a fixed panel at the bottom-right where it does not overlap CTAs.
export const ANALYTICS_SETTINGS_EVENT = "ipuni-analytics-settings-open";

export function openAnalyticsSettings() {
  window.dispatchEvent(new Event(ANALYTICS_SETTINGS_EVENT));
}

// Payment screens keep the banner out of the checkout flow; the footer link
// still opens the panel there.
const PAYMENT_ROUTE = /^\/(?:kakaopay-checkout|global-checkout|toss-checkout|payment-success|paypal-success|paypal-fail|kakaopay\/|toss\/)/;

const COPY = {
  ko: {
    title: "선택적 방문 통계",
    shortDescription: "선택적 방문 통계입니다. 거절해도 타로 이용에는 영향이 없습니다.",
    description: "Google Analytics로 선택적 방문·이용 통계를 수집합니다. 브라우저·기기 정보와 이용 통계가 처리될 수 있습니다. 거절해도 타로 이용에는 영향이 없으며, 선택은 언제든 변경할 수 있습니다.",
    allow: "허용",
    reject: "거절",
    settings: "분석 설정",
    close: "닫기",
    current: "현재 선택",
    granted: "허용됨",
    denied: "거절됨",
    unset: "선택하지 않음",
    error: "선택을 저장하지 못했습니다. 다시 시도해 주세요.",
  },
  en: {
    title: "Optional visit statistics",
    shortDescription: "Optional visit statistics. Declining does not affect tarot.",
    description: "Optional Google Analytics visit and usage statistics may process browser/device information and usage statistics. Declining does not affect tarot. You can change your choice at any time.",
    allow: "Allow",
    reject: "Reject",
    settings: "Analytics settings",
    close: "Close",
    current: "Current choice",
    granted: "Allowed",
    denied: "Rejected",
    unset: "Not chosen",
    error: "Your choice could not be saved. Please try again.",
  },
  ja: {
    title: "任意のアクセス統計",
    shortDescription: "任意のアクセス統計です。拒否してもタロットに影響はありません。",
    description: "Google Analyticsによる任意の訪問・利用統計のため、ブラウザ・端末情報や利用統計が処理される場合があります。拒否してもタロットの利用に影響はありません。選択はいつでも変更できます。",
    allow: "許可",
    reject: "拒否",
    settings: "アクセス解析の設定",
    close: "閉じる",
    current: "現在の選択",
    granted: "許可済み",
    denied: "拒否済み",
    unset: "未選択",
    error: "選択を保存できませんでした。もう一度お試しください。",
  },
  zh: {
    title: "可选访问统计",
    shortDescription: "可选访问统计。拒绝不会影响塔罗功能。",
    description: "可选择通过 Google Analytics 收集访问和使用统计，过程中可能会处理浏览器、设备信息及使用统计。拒绝不会影响塔罗功能，您可以随时更改选择。",
    allow: "允许",
    reject: "拒绝",
    settings: "分析设置",
    close: "关闭",
    current: "当前选择",
    granted: "已允许",
    denied: "已拒绝",
    unset: "尚未选择",
    error: "无法保存您的选择，请重试。",
  },
};

export default function AnalyticsConsent() {
  const [pathname] = useLocation();
  const { language } = useLanguage();
  const copy = COPY[language] ?? COPY.ko;
  const [consent, setConsent] = useState<Consent>(() => getAnalyticsConsent());
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [error, setError] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const panelId = useId();
  const titleId = useId();
  const descriptionId = useId();
  // First visit (no stored choice) shows the banner on every page a reading can
  // start from; after a choice it only reappears when the footer link asks.
  const visible = expanded || (consent === null && !dismissed && !PAYMENT_ROUTE.test(pathname));
  const actionClass = "min-h-[40px] sm:min-h-[44px] flex-1 rounded-lg border border-amber-300 bg-amber-50 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-amber-700 dark:bg-gray-800 dark:text-amber-100 dark:hover:bg-gray-700";

  useEffect(() => {
    const syncConsent = () => setConsent(getAnalyticsConsent());
    const openSettings = () => {
      setDismissed(false);
      setExpanded(true);
    };
    window.addEventListener("analytics-consent-changed", syncConsent);
    window.addEventListener(ANALYTICS_SETTINGS_EVENT, openSettings);
    return () => {
      window.removeEventListener("analytics-consent-changed", syncConsent);
      window.removeEventListener(ANALYTICS_SETTINGS_EVENT, openSettings);
    };
  }, []);

  useEffect(() => {
    if (expanded) panelRef.current?.focus();
  }, [expanded]);

  // On phones the banner is fixed at the top. Publish its real height so the
  // page content (logo, language menu, first CTA) sits below it, not under it.
  useEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.removeProperty("--ipuni-banner-h");
      return;
    }
    const el = panelRef.current;
    const update = () => {
      const isMobile = window.matchMedia("(max-width: 639px)").matches;
      const height = isMobile && el ? Math.ceil(el.getBoundingClientRect().height) : 0;
      if (height > 0) root.style.setProperty("--ipuni-banner-h", `${height}px`);
      else root.style.removeProperty("--ipuni-banner-h");
    };
    update();
    const observer = typeof ResizeObserver !== "undefined" && el ? new ResizeObserver(update) : null;
    if (observer && el) observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
      root.style.removeProperty("--ipuni-banner-h");
    };
  }, [visible, expanded]);

  const closeSettings = () => {
    setError(false);
    setExpanded(false);
  };

  const dismissBanner = () => {
    setError(false);
    setDismissed(true);
  };

  const choose = (choice: Exclude<Consent, null>) => {
    try {
      setAnalyticsConsent(choice);
      setConsent(getAnalyticsConsent());
      setError(false);
      setExpanded(false);
      setDismissed(true);
    } catch {
      setError(true);
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={copy.settings}
      lang={language}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 sm:inset-x-auto sm:top-auto sm:right-4 sm:bottom-3 sm:w-[380px]"
    >
      <section
        id={panelId}
        ref={panelRef}
        tabIndex={-1}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onKeyDown={(event) => {
          if (event.key === "Escape" && expanded) {
            event.stopPropagation();
            closeSettings();
          }
        }}
        className="pointer-events-auto relative max-h-[70dvh] w-full overflow-y-auto rounded-none border-x-0 border-t-0 border-b border-amber-200 bg-orange-50 p-1.5 text-amber-950 shadow-md shadow-amber-950/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700 sm:max-h-[60dvh] sm:rounded-2xl sm:border sm:p-4 sm:shadow-lg dark:border-amber-800 dark:bg-gray-900 dark:text-amber-100"
      >
        <div className="flex items-start gap-2">
          <h2 id={titleId} className={`${expanded ? "" : "sr-only sm:not-sr-only"} flex-1 text-xs sm:text-sm font-semibold tracking-wide leading-tight sm:leading-normal`}>
            {copy.title}
          </h2>
          {expanded ? (
            <button
              type="button"
              onClick={closeSettings}
              className="-mr-1 -mt-2 min-h-[44px] rounded-lg px-2 text-xs font-medium text-amber-900 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:text-amber-100"
            >
              {copy.close}
            </button>
          ) : (
            <button
              type="button"
              onClick={dismissBanner}
              aria-label={copy.close}
              className="absolute right-1 top-0.5 min-h-[28px] min-w-[28px] rounded-lg px-2 text-base leading-none text-amber-900 hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:static sm:mr-0 sm:ml-auto sm:min-h-[36px] sm:min-w-[36px] sm:text-lg dark:text-amber-100 dark:hover:bg-gray-800"
            >
              ×
            </button>
          )}
        </div>
        <div id={descriptionId}>
          {!expanded && (
            <p className="mt-0.5 pr-7 text-[11px] leading-snug text-amber-950/80 sm:hidden dark:text-amber-100/80">
              {copy.shortDescription}
            </p>
          )}
          <p className={`${expanded ? "mt-2 block" : "mt-2 hidden sm:block"} text-xs leading-relaxed text-amber-950/80 dark:text-amber-100/80`}>
            {copy.description}
          </p>
        </div>
        {(expanded || consent !== null) && (
          <p role="status" aria-live="polite" className="mt-2 text-xs font-medium">
            {copy.current}: {consent === "granted" ? copy.granted : consent === "denied" ? copy.denied : copy.unset}
          </p>
        )}
        {error && <p role="alert" className="mt-2 text-xs text-red-800 dark:text-red-300">{copy.error}</p>}
        <div className="mt-1 flex gap-2 sm:mt-3">
          <button type="button" className={actionClass} onClick={() => choose("granted")}>
            {copy.allow}
          </button>
          <button type="button" className={actionClass} onClick={() => choose("denied")}>
            {copy.reject}
          </button>
        </div>
      </section>
    </aside>
  );
}

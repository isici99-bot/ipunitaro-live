import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocation } from "wouter";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

type Consent = "granted" | "denied" | null;

const COPY = {
  ko: {
    title: "선택적 방문 통계",
    description: "Google Analytics로 선택적 방문·이용 통계를 수집합니다. 브라우저·기기 정보와 이용 통계가 처리될 수 있습니다. 거절해도 타로 이용에는 영향이 없으며, 선택은 언제든 변경할 수 있습니다.",
    allow: "허용",
    reject: "거절",
    settings: "분석 설정",
    close: "설정 닫기",
    current: "현재 선택",
    granted: "허용됨",
    denied: "거절됨",
    unset: "선택하지 않음",
    error: "선택을 저장하지 못했습니다. 다시 시도해 주세요.",
  },
  en: {
    title: "Optional visit statistics",
    description: "Optional Google Analytics visit and usage statistics may process browser/device information and usage statistics. Declining does not affect tarot. You can change your choice at any time.",
    allow: "Allow",
    reject: "Reject",
    settings: "Analytics settings",
    close: "Close settings",
    current: "Current choice",
    granted: "Allowed",
    denied: "Rejected",
    unset: "Not chosen",
    error: "Your choice could not be saved. Please try again.",
  },
  ja: {
    title: "任意のアクセス統計",
    description: "Google Analyticsによる任意の訪問・利用統計のため、ブラウザ・端末情報や利用統計が処理される場合があります。拒否してもタロットの利用に影響はありません。選択はいつでも変更できます。",
    allow: "許可",
    reject: "拒否",
    settings: "アクセス解析の設定",
    close: "設定を閉じる",
    current: "現在の選択",
    granted: "許可済み",
    denied: "拒否済み",
    unset: "未選択",
    error: "選択を保存できませんでした。もう一度お試しください。",
  },
  zh: {
    title: "可选访问统计",
    description: "可选择通过 Google Analytics 收集访问和使用统计，过程中可能会处理浏览器、设备信息及使用统计。拒绝不会影响塔罗功能，您可以随时更改选择。",
    allow: "允许",
    reject: "拒绝",
    settings: "分析设置",
    close: "关闭设置",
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
  const [error, setError] = useState(false);
  const settingsRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const panelId = useId();
  const titleId = useId();
  const descriptionId = useId();
  // Keep the homepage uncluttered; consent is still required for analytics.
  // Visitors can explicitly open settings without being auto-enrolled.
  const visible = expanded || (consent === null && pathname !== "/");
  const actionClass = "min-h-[44px] flex-1 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-amber-700 dark:bg-gray-800 dark:text-amber-100 dark:hover:bg-gray-700";

  useEffect(() => {
    const syncConsent = () => setConsent(getAnalyticsConsent());
    window.addEventListener("analytics-consent-changed", syncConsent);
    return () => window.removeEventListener("analytics-consent-changed", syncConsent);
  }, []);

  useEffect(() => {
    if (expanded) panelRef.current?.focus();
  }, [expanded]);

  const closeSettings = () => {
    setExpanded(false);
    settingsRef.current?.focus();
  };

  const choose = (choice: Exclude<Consent, null>) => {
    try {
      setAnalyticsConsent(choice);
      setConsent(getAnalyticsConsent());
      setError(false);
      closeSettings();
    } catch {
      setError(true);
    }
  };

  return (
    <aside
      aria-label={copy.settings}
      lang={language}
      className="pointer-events-none fixed bottom-3 left-3 right-3 z-50 flex flex-col items-end gap-2 sm:bottom-4 sm:left-auto sm:right-4 sm:w-[380px]"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      {visible && (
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
          className="pointer-events-auto max-h-[65dvh] w-full overflow-y-auto rounded-2xl border border-amber-200 bg-orange-50 p-4 text-amber-950 shadow-lg shadow-amber-950/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700 dark:border-amber-800 dark:bg-gray-900 dark:text-amber-100"
        >
          <h2 id={titleId} className="text-sm font-semibold tracking-wide">
            {copy.title}
          </h2>
          <p id={descriptionId} className="mt-2 text-xs leading-relaxed text-amber-950/80 dark:text-amber-100/80">
            {copy.description}
          </p>
          <p role="status" aria-live="polite" className="mt-2 text-xs font-medium">
            {copy.current}: {consent === "granted" ? copy.granted : consent === "denied" ? copy.denied : copy.unset}
          </p>
          {error && <p role="alert" className="mt-2 text-xs text-red-800 dark:text-red-300">{copy.error}</p>}
          <div className="mt-3 flex gap-2">
            <button type="button" className={actionClass} onClick={() => choose("granted")}>
              {copy.allow}
            </button>
            <button type="button" className={actionClass} onClick={() => choose("denied")}>
              {copy.reject}
            </button>
          </div>
        </section>
      )}
      <button
        ref={settingsRef}
        type="button"
        aria-expanded={visible}
        aria-controls={visible ? panelId : undefined}
        onClick={() => {
          setError(false);
          if (expanded) closeSettings();
          else setExpanded(true);
        }}
        className="pointer-events-auto min-h-[44px] max-w-full rounded-full border border-amber-200 bg-orange-50 px-4 py-2 text-xs font-medium text-amber-900 shadow-sm transition-colors hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-amber-800 dark:bg-gray-900 dark:text-amber-100 dark:hover:bg-gray-800"
      >
        {expanded && consent !== null ? copy.close : copy.settings}
      </button>
    </aside>
  );
}

import * as React from "react";
import { useBrowserLocation } from "wouter/use-browser-location";
import type { BaseLocationHook } from "wouter";
import { localeFromPath, stripLocale, withLocale, type Locale } from "@/lib/locale";

const STORAGE_KEY = "ipunitaro-language";

function savedLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ko" || saved === "en" || saved === "ja" || saved === "zh") return saved;
  } catch {
    /* Safari private mode */
  }
  return "ko";
}

function browserLocale(): Locale {
  try {
    if (navigator.language.toLowerCase().startsWith("ja")) return "ja";
    if (navigator.language.toLowerCase().startsWith("zh")) return "zh";
    if (navigator.language.toLowerCase().startsWith("ko")) return "ko";
  } catch {
    /* ignore */
  }
  return "ko";
}

export function currentPathLocale(): Locale | null {
  try {
    return localeFromPath(window.location.pathname);
  } catch {
    return null;
  }
}

/**
 * Language the URL stands for. A localized prefix (or the lack of one) wins,
 * because the address bar and the page content must agree for search engines.
 * In-app language changes write the prefix, so this stays consistent.
 */
export function activeLocale(): Locale {
  const fromPath = currentPathLocale();
  if (fromPath) return fromPath;
  return savedLocale() || browserLocale();
}

/**
 * wouter location hook that keeps the locale prefix in the address bar while
 * the router matches unprefixed paths, so existing routes and links are
 * untouched: <Route path="/gallery"> still matches /en/gallery.
 */
export const useLocalizedLocation: BaseLocationHook = (options?: { ssrPath?: string }) => {
  const [path, navigate] = useBrowserLocation(options);

  const localizedNavigate = React.useCallback(
    (to: string, ...rest: unknown[]) => {
      const locale = currentPathLocale() ?? savedLocale();
      return (navigate as (to: string, ...args: unknown[]) => void)(withLocale(to, locale), ...rest);
    },
    [navigate],
  );

  return [stripLocale(path), localizedNavigate];
};

/** Keeps an existing page URL valid while switching language. */
export function localeHref(target: string, locale: Locale): string {
  return withLocale(target, locale);
}

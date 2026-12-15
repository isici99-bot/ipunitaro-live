// Locale-aware URLs: /en, /ja, /zh prefixes with Korean at the site root.
// The prefix is a real, crawlable URL. Inside the app it is stripped before
// route matching, so every existing route keeps working unchanged.

export const LOCALES = ["ko", "en", "ja", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

const PREFIX_RE = /^\/(ko|en|ja|zh)(?=\/|$)/;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function localeFromPath(pathname: string): Locale | null {
  const match = pathname.match(PREFIX_RE);
  return match ? (match[1] as Locale) : null;
}

/** "/en/gallery" -> "/gallery", "/en" -> "/", "/gallery" -> "/gallery" */
export function stripLocale(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (!locale) return pathname || "/";
  const rest = pathname.slice(locale.length + 1);
  if (!rest) return "/";
  return rest.startsWith("/") ? rest : `/${rest}`;
}

/** Opposite of stripLocale. Korean has no prefix because it is the default. */
export function withLocale(target: string, locale: Locale): string {
  if (!target.startsWith("/")) return target;
  const [rawPath, ...queryParts] = target.split("?");
  const query = queryParts.length ? `?${queryParts.join("?")}` : "";
  if (localeFromPath(rawPath)) return target;
  if (locale === "ko") return target;
  return `/${locale}${rawPath === "/" ? "" : rawPath}${query}`;
}

export function localeHome(locale: Locale): string {
  return locale === "ko" ? "/" : `/${locale}`;
}

/** Alternates for one page across the four locales. `path` is unprefixed. */
export function alternatesFor(path: string) {
  const bare = path === "/" ? "" : path;
  return [
    { hreflang: "ko", href: bare || "/" },
    { hreflang: "en", href: `/en${bare}` },
    { hreflang: "ja", href: `/ja${bare}` },
    { hreflang: "zh", href: `/zh${bare}` },
    { hreflang: "x-default", href: bare || "/" },
  ];
}

/** Site-wide alternates used by the app shell. */
export function homeAlternates() {
  return alternatesFor("/");
}

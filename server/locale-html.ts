import express, { type Express, type Request, type Response, type NextFunction } from "express";
import fs from "node:fs";
import path from "node:path";

/**
 * Locale URLs for the app shell.
 *
 * The site is a Vite single-page app, so /en, /ja and /zh would otherwise
 * return the Korean document and Google/Naver would see four identical pages
 * under four addresses. This middleware serves the built index.html with the
 * language, title, description, canonical and hreflang tags already in the
 * HTML, so no JavaScript is required to see them.
 *
 * /ko and /ko/... redirect to the unprefixed Korean URLs instead of competing
 * with them.
 */

const SITE = "https://ipunitaro.com";

type Locale = "ko" | "en" | "ja" | "zh";

const LOCALE_META: Record<Locale, { title: string; description: string; ogLocale: string; siteName: string; keywords: string; author: string }> = {
  ko: {
    title: "이푸니타로 - 고양이 타로 리딩 | 무료 1장 타로, 4장 리딩",
    description:
      "고양이 이푸니와 함께하는 타로. 무료로 1장을 뽑아 오늘의 메시지를 확인하고, 질문에 맞춘 4장 리딩으로 과거·현재·미래·결론을 살펴보세요. 한국어·영어·일본어·중국어 지원.",
    ogLocale: "ko_KR",
    siteName: "이푸니타로",
    keywords: "타로, 타로카드, 운세, 점술, 이푸니, 고양이타로, 지브리, AI타로, 타로리딩, 무료타로",
    author: "석우타로",
  },
  en: {
    title: "Ipunitaro - tarot with Ipuni the cat | free one-card draw and four-card reading",
    description:
      "Tarot with Ipuni the cat. Draw one card free for today's message, then explore past, present, future and conclusion with a four-card reading tuned to your question.",
    ogLocale: "en_US",
    siteName: "Ipunitaro",
    keywords: "tarot, tarot cards, free tarot reading, AI tarot, cat tarot, Ipunitaro",
    author: "Seokwoo Tarot",
  },
  ja: {
    title: "イプニタロ - 猫のタロット占い | 無料1枚引きと4枚リーディング",
    description:
      "猫のイプニと一緒に引くタロット。無料の1枚引きで今日のメッセージを見て、質問に合わせた4枚リーディングで過去・現在・未来・結論を読み解きます。",
    ogLocale: "ja_JP",
    siteName: "イプニタロ",
    keywords: "タロット, タロットカード, 無料タロット, AIタロット, 猫タロット, イプニタロ",
    author: "Seokwoo Tarot",
  },
  zh: {
    title: "伊普尼塔罗 - 猫咪塔罗占卜 | 免费单张与四张解读",
    description:
      "与猫咪伊普尼一起抽塔罗。免费抽一张看今日信息，再用四张牌解读过去、现在、未来与结论。",
    ogLocale: "zh_CN",
    siteName: "伊普尼塔罗",
    keywords: "塔罗, 塔罗牌, 免费塔罗, AI塔罗, 猫咪塔罗, 伊普尼塔罗",
    author: "Seokwoo Tarot",
  },
};

const PREFIX_RE = /^\/(ko|en|ja|zh)(?=\/|$)/;

/** Public pages that are reachable without a locale prefix (Korean default). */
const KOREAN_PUBLIC_PATHS = new Set(["/", "/gallery", "/daily-fortune", "/refund-policy"]);

const escapeAttr = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Alternates for one page: every locale serves the same unprefixed route. */
function alternates(barePath: string): { hreflang: string; href: string }[] {
  const bare = barePath && barePath !== "/" ? barePath : "";
  return [
    { hreflang: "ko", href: `${SITE}${bare || "/"}` },
    { hreflang: "en", href: `${SITE}/en${bare}` },
    { hreflang: "ja", href: `${SITE}/ja${bare}` },
    { hreflang: "zh", href: `${SITE}/zh${bare}` },
    { hreflang: "x-default", href: `${SITE}${bare || "/"}` },
  ];
}

/**
 * Rewrites the built document for one locale. Each replacement is anchored on
 * the tag the app itself ships, and a missing tag is appended rather than
 * silently dropped.
 */
export function localizeHtml(html: string, locale: Locale, barePath?: string): string {
  const meta = LOCALE_META[locale];
  // barePath is the route without a locale prefix: "/" or "/gallery".
  const normalized = barePath && barePath.length > 1 ? barePath.replace(/\/+$/, "") : "";
  const bare = normalized || "/";
  const canonical =
    locale === "ko" ? `${SITE}${bare}` : `${SITE}/${locale}${normalized}`;
  const altTags = alternates(bare)
    .map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`)
    .join("\n    ");

  let out = html.replace(/<html lang="[^"]*"/i, `<html lang="${locale}"`);
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);

  const replaceContent = (pattern: RegExp, value: string) => {
    if (pattern.test(out)) {
      out = out.replace(pattern, (match) => match.replace(/content="[^"]*"/i, `content="${escapeAttr(value)}"`));
      return true;
    }
    return false;
  };

  const headExtras: string[] = [];

  if (!replaceContent(/<meta name="description"[^>]*>/i, meta.description)) {
    headExtras.push(`<meta name="description" content="${escapeAttr(meta.description)}">`);
  }
  replaceContent(/<meta property="og:title"[^>]*>/i, meta.title);
  replaceContent(/<meta property="og:description"[^>]*>/i, meta.description);
  replaceContent(/<meta property="og:url"[^>]*>/i, canonical);
  replaceContent(/<meta property="og:locale"[^>]*>/i, meta.ogLocale);
  replaceContent(/<meta name="twitter:title"[^>]*>/i, meta.title);
  replaceContent(/<meta name="twitter:description"[^>]*>/i, meta.description);
  replaceContent(/<meta name="twitter:url"[^>]*>/i, canonical);
  replaceContent(/<meta name="keywords"[^>]*>/i, meta.keywords);
  replaceContent(/<meta name="author"[^>]*>/i, meta.author);
  replaceContent(/<meta property="og:site_name"[^>]*>/i, meta.siteName);
  replaceContent(/<meta name="application-name"[^>]*>/i, meta.siteName);
  replaceContent(/<meta name="apple-mobile-web-app-title"[^>]*>/i, meta.siteName);

  // Canonical: replace the whole tag so a stale value cannot survive.
  const canonicalTag = `<link rel="canonical" href="${canonical}">`;
  if (/<link rel="canonical"[^>]*>/i.test(out)) {
    out = out.replace(/<link rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    headExtras.push(canonicalTag);
  }

  // Drop any existing alternates, then add the full cluster once.
  out = out.replace(/[ \t]*<link rel="alternate" hreflang="[^"]*"[^>]*>\s*\n?/gi, "");
  headExtras.push(altTags);

  if (headExtras.length) {
    out = out.replace(/<\/head>/i, `    ${headExtras.join("\n    ")}\n  </head>`);
  }
  return out;
}

function readShell(distPath: string): { html: string; mtime: number } | null {
  const file = path.join(distPath, "index.html");
  try {
    const stat = fs.statSync(file);
    return { html: fs.readFileSync(file, "utf8"), mtime: stat.mtimeMs };
  } catch {
    return null;
  }
}

export function registerLocaleHtml(app: Express, distPathOverride?: string) {
  const distPath = distPathOverride ?? path.resolve(import.meta.dirname, "public");
  let cache: { html: string; mtime: number } | null = null;

  const shell = () => {
    const fresh = readShell(distPath);
    if (fresh && (!cache || cache.mtime !== fresh.mtime)) cache = fresh;
    return cache;
  };

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    const pathname = req.path;
    const match = pathname.match(PREFIX_RE);

    // Unprefixed public pages keep the Korean document but must not claim the
    // home page as their canonical, or search engines fold them into "/".
    if (!match) {
      const bare = pathname.replace(/\/+$/, "") || "/";
      if (!KOREAN_PUBLIC_PATHS.has(bare)) return next();
      if (path.extname(pathname)) return next();
      const doc = shell();
      if (!doc) return next();
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      return res.status(200).send(localizeHtml(doc.html, "ko", bare));
    }

    const locale = match[1] as Locale;
    const rest = pathname.slice(locale.length + 1);

    // Korean lives at the root; keep a single address for it.
    if (locale === "ko") {
      const target = rest ? (rest.startsWith("/") ? rest : `/${rest}`) : "/";
      return res.redirect(301, target + (req.url.includes("?") ? `?${req.url.split("?")[1]}` : ""));
    }

    // A file on disk wins (card pages, icons, manifest, robots.txt).
    if (path.extname(pathname)) return next();
    const staticIndex = path.join(distPath, pathname, "index.html");
    if (fs.existsSync(staticIndex)) return next();

    // /en/ and /en/gallery/ are the same page as /en and /en/gallery.
    if (pathname.length > locale.length + 1 && pathname.endsWith("/")) {
      const query = req.url.includes("?") ? `?${req.url.split("?")[1]}` : "";
      return res.redirect(301, pathname.replace(/\/+$/, "") + query);
    }

    const doc = shell();
    if (!doc) return next();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    return res.status(200).send(localizeHtml(doc.html, locale, rest || "/"));
  });
}

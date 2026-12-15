/**
 * Generates the crawlable part of ipunitaro.com into client/public:
 *   /cards/                     card index (Korean)
 *   /cards/<slug>/              one page per card (Korean)
 *   /en/cards/                  card index (English)
 *   /en/cards/<slug>/           one page per card (English)
 *   /sitemap.xml
 *   /robots.txt
 *
 * Vite copies client/public into dist/public, so express.static serves these
 * files directly before the single-page-app fallback. No new dependency and no
 * runtime rendering is involved: the HTML is complete without JavaScript.
 *
 * Run with `npm run seo` after changing card content or routes, then commit.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_CARD_SEO } from "../../shared/card-seo";
import { CARD_TRANSLATIONS } from "../../shared/tarot-translations";
import type { CardSeoContent } from "../../shared/tarot-card-seo";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const PUBLIC = path.join(ROOT, "client", "public");
const SITE = "https://ipunitaro.com";
const BUILD_DATE = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());

type Lang = "ko" | "en";

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const COPY = {
  ko: {
    site: "이푸니타로",
    brandLine: "고양이 이푸니와 함께하는 타로",
    home: "홈",
    cards: "타로 카드 78장 의미",
    cardsPath: "/cards/",
    cardPath: (slug: string) => `/cards/${slug}/`,
    appHome: "/",
    freeReading: "/daily-fortune",
    freeReadingLabel: "무료로 타로 1장 보기",
    paidLabel: "4장 리딩 보기",
    readingCta: "이 카드로 직접 리딩해 보기",
    upright: "정방향 의미",
    reversed: "역방향 의미",
    love: "연애에서의 의미",
    work: "일과 돈에서의 의미",
    advice: "이 카드가 건네는 조언",
    keywords: "키워드",
    howTo: "리딩에서 이 카드가 나왔다면",
    related: "함께 보면 좋은 카드",
    prev: "이전 카드",
    next: "다음 카드",
    allCards: "78장 전체 보기",
    faq: "자주 묻는 질문",
    uprightOnly:
      "이푸니타로의 실제 리딩은 78장 모두 정방향으로 진행합니다. 위의 역방향 설명은 카드의 전통적인 상징을 이해하기 위한 참고 내용이며, 서비스에서 역방향 뽑기를 제공한다는 뜻은 아닙니다.",
    about: "이 페이지는 라이더-웨이트-스미스 계열 78장 타로의 일반적인 상징을 한국어로 정리한 것입니다. 리딩 결과는 참고용이며 미래를 확정하지 않습니다.",
    major: "메이저 아르카나",
    minor: "마이너 아르카나",
    arcanaLink: "아르카나",
    updated: "최종 수정",
    indexTitle: "타로 카드 78장 의미와 해석",
    indexIntro:
      "메이저 아르카나 22장과 마이너 아르카나 56장(컵·완드·소드·펜타클)의 정방향과 역방향 의미를 카드별로 정리했습니다. 궁금한 카드를 눌러 연애·일·돈에서의 해석과 조언을 확인해 보세요.",
    suitIntro: {
      cups: "감정과 관계, 내면의 흐름을 다루는 슈트입니다.",
      wands: "의지와 열정, 시작의 에너지를 다루는 슈트입니다.",
      swords: "사고와 판단, 갈등과 소통을 다루는 슈트입니다.",
      pentacles: "돈과 일, 현실의 기반을 다루는 슈트입니다.",
    },
  },
  en: {
    site: "Ipunitaro",
    brandLine: "Tarot with Ipuni the cat",
    home: "Home",
    cards: "All 78 tarot card meanings",
    cardsPath: "/en/cards/",
    cardPath: (slug: string) => `/en/cards/${slug}/`,
    appHome: "/en",
    freeReading: "/en/daily-fortune",
    freeReadingLabel: "Draw one free card",
    paidLabel: "See the four-card reading",
    readingCta: "Read with this card now",
    upright: "Upright meaning",
    reversed: "Reversed meaning",
    love: "In love",
    work: "In work and money",
    advice: "What this card advises",
    keywords: "Keywords",
    howTo: "When this card appears in a reading",
    related: "Cards to read alongside",
    prev: "Previous card",
    next: "Next card",
    allCards: "See all 78 cards",
    faq: "Frequently asked",
    uprightOnly:
      "Ipunitaro reads all 78 cards upright. The reversed meaning above is background on the card's traditional symbolism; the service does not draw cards reversed.",
    about:
      "This page summarizes the common Rider-Waite-Smith symbolism for this card. Readings are for reflection and do not fix the future.",
    major: "Major Arcana",
    minor: "Minor Arcana",
    arcanaLink: "Arcana",
    updated: "Last updated",
    indexTitle: "All 78 tarot cards: meanings and interpretations",
    indexIntro:
      "Upright and reversed meanings for the 22 Major Arcana and the 56 Minor Arcana (Cups, Wands, Swords, Pentacles). Open any card for its reading in love, work and money, plus practical advice.",
    suitIntro: {
      cups: "The suit of feeling, relationships and inner life.",
      wands: "The suit of will, passion and starting energy.",
      swords: "The suit of thought, judgment, conflict and communication.",
      pentacles: "The suit of money, work and practical foundations.",
    },
  },
} as const;

const CSS = `
:root{--amber:#b45309;--amber-dark:#7c2d12;--ink:#3f2d1b;--soft:#fdf6ec;--line:#f0dcc0}
*{box-sizing:border-box}
body{margin:0;background:linear-gradient(180deg,#fffdf8,#fdf6ec 60%,#fbeed9);color:var(--ink);
 font-family:"Apple SD Gothic Neo","Noto Sans KR","Hiragino Sans","Microsoft YaHei",system-ui,sans-serif;line-height:1.75}
header,main,footer{max-width:820px;margin:0 auto;padding:0 20px}
a{color:var(--amber-dark)}
.top{padding:18px 0 8px;font-size:14px;display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.top .brand{font-weight:700;color:var(--amber-dark);text-decoration:none;margin-right:auto}
.crumb{font-size:13px;color:#8a6d4b;padding:6px 0 18px}
.crumb a{color:#8a6d4b}
h1{font-size:1.85rem;line-height:1.35;margin:6px 0 10px;color:var(--amber-dark)}
h2{font-size:1.2rem;margin:34px 0 10px;color:var(--amber);border-left:5px solid #f3c98b;padding-left:10px}
h3{font-size:1rem;margin:18px 0 6px}
p{margin:8px 0}
.lead{font-size:1.02rem}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 4px;padding:0;list-style:none}
.chips li{background:#fff4e2;border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:.86rem}
.art{height:6px;border-radius:999px;background:linear-gradient(90deg,#f7c873,#e8a2b0,#b5a3e0);margin:18px 0 6px}
.note{font-size:.86rem;color:#8a6d4b;background:#fffaf0;border-left:3px solid #f3c98b;padding:8px 12px;border-radius:8px}
.box{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px 20px;margin:14px 0;box-shadow:0 2px 10px rgba(180,83,9,.05)}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0}
.cta a{display:inline-block;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700}
.cta .primary{background:linear-gradient(90deg,#f0a04b,#e28f4e);color:#fff}
.cta .ghost{border:1px solid var(--line);background:#fff;color:var(--amber-dark)}
ul.cards{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
ul.cards a{display:block;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none}
ul.cards b{display:block;color:var(--amber-dark)}
ul.cards span{font-size:.82rem;color:#8a6d4b}
dl.faq dt{font-weight:700;margin-top:14px}
dl.faq dd{margin:4px 0 0}
footer{padding:36px 0 48px;font-size:.82rem;color:#8a6d4b}
.pager{display:flex;justify-content:space-between;gap:12px;margin:26px 0;font-size:.9rem}
@media (max-width:520px){h1{font-size:1.5rem}}
`;

function names(card: CardSeoContent) {
  const t = CARD_TRANSLATIONS[card.deckName] ?? CARD_TRANSLATIONS[card.deckName.replace(/^The /, "")];
  return {
    ko: t?.ko ?? { name: card.deckName, keywords: [] },
    en: t?.en ?? { name: card.deckName, keywords: [] },
  };
}

function alternates(card: CardSeoContent) {
  return [
    { hreflang: "ko", href: `${SITE}/cards/${card.slug}/` },
    { hreflang: "en", href: `${SITE}/en/cards/${card.slug}/` },
    { hreflang: "x-default", href: `${SITE}/cards/${card.slug}/` },
  ];
}

function page(opts: {
  lang: Lang;
  title: string;
  description: string;
  canonical: string;
  alts: { hreflang: string; href: string }[];
  ogImage?: string;
  body: string;
  jsonLd: unknown[];
  keywords?: string;
}) {
  const ogLocale = opts.lang === "ko" ? "ko_KR" : "en_US";
  const altTags = opts.alts
    .map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}">`)
    .join("\n    ");
  const ld = opts.jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n    ");
  return `<!DOCTYPE html>
<html lang="${opts.lang}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(opts.title)}</title>
    <meta name="description" content="${esc(opts.description)}">
    ${opts.keywords ? `<meta name="keywords" content="${esc(opts.keywords)}">` : ""}
    <link rel="canonical" href="${esc(opts.canonical)}">
    ${altTags}
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="${COPY[opts.lang].site}">
    <meta property="og:title" content="${esc(opts.title)}">
    <meta property="og:description" content="${esc(opts.description)}">
    <meta property="og:url" content="${esc(opts.canonical)}">
    <meta property="og:image" content="${opts.ogImage ?? `${SITE}/icon-512.png`}">
    <meta property="og:locale" content="${ogLocale}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#f59e0b">
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
    <style>${CSS}</style>
    ${ld}
  </head>
  <body>
${opts.body}
  </body>
</html>
`;
}

function header(lang: Lang) {
  const c = COPY[lang];
  return `    <header class="top">
      <a class="brand" href="${c.appHome}">🐾 ${c.site}</a>
      <a href="${c.cardsPath}">${c.cards}</a>
      <a href="${c.appHome}">${c.home}</a>
    </header>`;
}

function footer(lang: Lang) {
  const c = COPY[lang];
  return `    <footer>
      <p>${c.about}</p>
      <p><a href="${c.appHome}">${c.brandLine}</a> · <a href="${c.cardsPath}">${c.cards}</a> · ${c.updated} ${BUILD_DATE}</p>
    </footer>`;
}

function ctaBlock(lang: Lang) {
  const c = COPY[lang];
  return `      <div class="cta">
        <a class="primary" href="${c.freeReading}">🔮 ${c.freeReadingLabel}</a>
        <a class="ghost" href="${c.appHome}">${c.paidLabel} →</a>
      </div>`;
}

function cardPage(card: CardSeoContent, lang: Lang) {
  const c = COPY[lang];
  const n = names(card)[lang];
  const idx = ALL_CARD_SEO.indexOf(card);
  const prev = ALL_CARD_SEO[(idx - 1 + ALL_CARD_SEO.length) % ALL_CARD_SEO.length];
  const next = ALL_CARD_SEO[(idx + 1) % ALL_CARD_SEO.length];
  const related = ALL_CARD_SEO.filter(
    (other) =>
      other.slug !== card.slug &&
      (card.arcana === "major" ? other.arcana === "major" : other.suit === card.suit),
  ).slice(0, 4);

  const title =
    lang === "ko"
      ? `${n.name} 타로 카드 의미 (정방향·역방향 해석) | ${c.site}`
      : `${n.name} tarot card meaning (upright and reversed) | ${c.site}`;
  const description =
    lang === "ko"
      ? `${n.name} 카드의 정방향·역방향 의미와 연애·일·돈 해석, 조언을 정리했습니다. 키워드: ${n.keywords.join(", ")}.`
      : `${n.name}: upright and reversed meanings, plus love, work, money and practical advice. Keywords: ${n.keywords.join(", ")}.`;

  const canonical = `${SITE}${c.cardPath(card.slug)}`;
  const alts = alternates(card);

  const arcanaLabel = card.arcana === "major" ? c.major : `${c.minor} · ${card.suit ? (lang === "ko" ? { cups: "컵", wands: "완드", swords: "소드", pentacles: "펜타클" }[card.suit] : { cups: "Cups", wands: "Wands", swords: "Swords", pentacles: "Pentacles" }[card.suit]) : ""}`;

  const faq = [
    {
      q: lang === "ko" ? `${n.name} 카드는 무슨 뜻인가요?` : `What does ${n.name} mean?`,
      a: card.upright[lang],
    },
    {
      q: lang === "ko" ? `${n.name} 카드가 역방향으로 나오면 어떻게 보나요?` : `What does ${n.name} mean reversed?`,
      a: card.reversed[lang],
    },
    {
      q: lang === "ko" ? `${n.name} 카드가 연애 리딩에서 나오면?` : `${n.name} in a love reading?`,
      a: card.love[lang],
    },
  ];

  const body = `${header(lang)}
    <main>
      <nav class="crumb" aria-label="breadcrumb">
        <a href="${c.appHome}">${c.home}</a> › <a href="${c.cardsPath}">${c.cards}</a> › ${esc(n.name)}
      </nav>
      <h1>${esc(n.name)} ${lang === "ko" ? "타로 카드 의미" : "tarot card meaning"}</h1>
      <p class="lead">${esc(arcanaLabel)}${card.arcana === "major" ? (lang === "ko" ? " 22장 중 하나" : " · one of 22") : ""}</p>
      <ul class="chips">${n.keywords.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
      <div class="art"></div>

      <h2>${c.upright}</h2>
      <p>${esc(card.upright[lang])}</p>

      <h2>${c.reversed}</h2>
      <p>${esc(card.reversed[lang])}</p>
      <p class="note">${esc(c.uprightOnly)}</p>

      <h2>${c.love}</h2>
      <p>${esc(card.love[lang])}</p>

      <h2>${c.work}</h2>
      <p>${esc(card.work[lang])}</p>

      <h2>${c.advice}</h2>
      <div class="box"><p>${esc(card.advice[lang])}</p></div>

      <h2>${c.howTo}</h2>
      <p>${
        lang === "ko"
          ? `${n.name} 카드는 리딩에서 어느 자리에 놓이느냐에 따라 초점이 달라집니다. 과거 자리에서는 지금의 배경이 되는 패턴으로, 현재 자리에서는 지금 다뤄야 할 문제로, 미래 자리에서는 지금 흐름이 이어질 때의 가능성으로, 결론 자리에서는 앞선 카드들을 하나로 묶는 방향으로 읽습니다.`
          : `${n.name} shifts focus with its position. In the past it reads as the pattern behind the present; in the present as the issue to address now; in the future as the possibility if the current pattern continues; in the conclusion as the direction that ties the other cards together.`
      }</p>

${ctaBlock(lang)}

      <h2>${c.faq}</h2>
      <dl class="faq">
        ${faq.map((f) => `<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`).join("\n        ")}
      </dl>

      <h2>${c.related}</h2>
      <ul class="cards">
        ${related
          .map((other) => {
            const on = names(other)[lang];
            return `<li><a href="${c.cardPath(other.slug)}"><b>${esc(on.name)}</b><span>${esc(on.keywords.slice(0, 3).join(" · "))}</span></a></li>`;
          })
          .join("\n        ")}
      </ul>

      <div class="pager">
        <a href="${c.cardPath(prev.slug)}">← ${c.prev}: ${esc(names(prev)[lang].name)}</a>
        <a href="${c.cardPath(next.slug)}">${c.next}: ${esc(names(next)[lang].name)} →</a>
      </div>
    </main>
${footer(lang)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      inLanguage: lang,
      isPartOf: { "@type": "WebSite", name: c.site, url: SITE },
      mainEntityOfPage: canonical,
      dateModified: BUILD_DATE,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.home, item: `${SITE}${c.appHome}` },
        { "@type": "ListItem", position: 2, name: c.cards, item: `${SITE}${c.cardsPath}` },
        { "@type": "ListItem", position: 3, name: n.name, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return {
    html: page({
      lang,
      title,
      description,
      canonical,
      alts,
      body,
      jsonLd,
      keywords: [n.name, ...n.keywords, lang === "ko" ? "타로" : "tarot"].join(", "),
    }),
    url: c.cardPath(card.slug),
  };
}

function indexPage(lang: Lang) {
  const c = COPY[lang];
  const canonical = `${SITE}${c.cardsPath}`;
  const alts = [
    { hreflang: "ko", href: `${SITE}/cards/` },
    { hreflang: "en", href: `${SITE}/en/cards/` },
    { hreflang: "x-default", href: `${SITE}/cards/` },
  ];
  const sections: { key: "major" | "cups" | "wands" | "swords" | "pentacles"; label: string; note: string }[] = [
    { key: "major", label: c.major, note: lang === "ko" ? "인생의 큰 흐름과 국면을 상징하는 22장입니다." : "Twenty-two cards for the large arcs of a life." },
    ...(["cups", "wands", "swords", "pentacles"] as const).map((suit) => ({
      key: suit,
      label: lang === "ko" ? `${c.minor} · ${{ cups: "컵", wands: "완드", swords: "소드", pentacles: "펜타클" }[suit]}` : `${c.minor} · ${{ cups: "Cups", wands: "Wands", swords: "Swords", pentacles: "Pentacles" }[suit]}`,
      note: c.suitIntro[suit],
    })),
  ];

  const body = `${header(lang)}
    <main>
      <nav class="crumb" aria-label="breadcrumb"><a href="${c.appHome}">${c.home}</a> › ${c.cards}</nav>
      <h1>${c.indexTitle}</h1>
      <p class="lead">${c.indexIntro}</p>
${ctaBlock(lang)}
${sections
  .map((section) => {
    const list = ALL_CARD_SEO.filter((card) =>
      section.key === "major" ? card.arcana === "major" : card.suit === section.key,
    );
    return `      <h2>${section.label}</h2>
      <p>${section.note}</p>
      <ul class="cards">
        ${list
          .map((card) => {
            const on = names(card)[lang];
            return `<li><a href="${c.cardPath(card.slug)}"><b>${esc(on.name)}</b><span>${esc(on.keywords.slice(0, 3).join(" · "))}</span></a></li>`;
          })
          .join("\n        ")}
      </ul>`;
  })
  .join("\n")}
    </main>
${footer(lang)}`;

  return {
    html: page({
      lang,
      title: `${c.indexTitle} | ${c.site}`,
      description: c.indexIntro,
      canonical,
      alts,
      body,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: c.indexTitle,
          description: c.indexIntro,
          inLanguage: lang,
          url: canonical,
        },
      ],
    }),
    url: c.cardsPath,
  };
}

function sitemap(entries: { url: string; alts: { hreflang: string; href: string }[]; priority: string; changefreq: string }[]) {
  const items = entries
    .map((entry) => {
      const links = entry.alts
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}"/>`)
        .join("\n");
      return `  <url>
    <loc>${esc(SITE + entry.url)}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
${links}
  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${items}
</urlset>
`;
}

const ROBOTS = `# robots.txt for ipunitaro.com
User-agent: *
Allow: /

# 결제·계정·API는 검색 노출 대상이 아닙니다.
Disallow: /api/
Disallow: /kakaopay-checkout
Disallow: /kakaopay/
Disallow: /toss-checkout
Disallow: /toss/
Disallow: /global-checkout
Disallow: /payment-success
Disallow: /paypal-
Disallow: /credit-history

# 언어별 URL을 정식 주소로 사용합니다. (lang 파라미터 중복 방지)
Disallow: /*?lang=

Sitemap: ${SITE}/sitemap.xml
`;

function write(relative: string, content: string) {
  const file = path.join(PUBLIC, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}

function main() {
  const problems: string[] = [];
  const seenSlugs = new Set<string>();
  for (const card of ALL_CARD_SEO) {
    if (seenSlugs.has(card.slug)) problems.push(`duplicate slug: ${card.slug}`);
    seenSlugs.add(card.slug);
    const t = CARD_TRANSLATIONS[card.deckName] ?? CARD_TRANSLATIONS[card.deckName.replace(/^The /, "")];
    if (!t) problems.push(`missing CARD_TRANSLATIONS entry: ${card.deckName}`);
  }
  if (ALL_CARD_SEO.length !== 78) problems.push(`expected 78 cards, found ${ALL_CARD_SEO.length}`);
  if (problems.length) {
    console.error("Card content problems:\n - " + problems.join("\n - "));
    process.exit(1);
  }

  const entries: { url: string; alts: { hreflang: string; href: string }[]; priority: string; changefreq: string }[] = [];
  const homeAlts = [
    { hreflang: "ko", href: `${SITE}/` },
    { hreflang: "en", href: `${SITE}/en` },
    { hreflang: "ja", href: `${SITE}/ja` },
    { hreflang: "zh", href: `${SITE}/zh` },
    { hreflang: "x-default", href: `${SITE}/` },
  ];
  entries.push({ url: "/", alts: homeAlts, priority: "1.0", changefreq: "daily" });
  entries.push({ url: "/en", alts: homeAlts, priority: "0.9", changefreq: "weekly" });
  entries.push({ url: "/ja", alts: homeAlts, priority: "0.8", changefreq: "weekly" });
  entries.push({ url: "/zh", alts: homeAlts, priority: "0.8", changefreq: "weekly" });
  entries.push({
    url: "/daily-fortune",
    alts: [
      { hreflang: "ko", href: `${SITE}/daily-fortune` },
      { hreflang: "en", href: `${SITE}/en/daily-fortune` },
      { hreflang: "x-default", href: `${SITE}/daily-fortune` },
    ],
    priority: "0.8",
    changefreq: "daily",
  });
  entries.push({ url: "/gallery", alts: [{ hreflang: "ko", href: `${SITE}/gallery` }], priority: "0.6", changefreq: "monthly" });

  for (const lang of ["ko", "en"] as Lang[]) {
    const idx = indexPage(lang);
    write(`${idx.url.slice(1)}index.html`, idx.html);
    entries.push({
      url: idx.url,
      alts: [
        { hreflang: "ko", href: `${SITE}/cards/` },
        { hreflang: "en", href: `${SITE}/en/cards/` },
        { hreflang: "x-default", href: `${SITE}/cards/` },
      ],
      priority: "0.8",
      changefreq: "weekly",
    });
    for (const card of ALL_CARD_SEO) {
      const built = cardPage(card, lang);
      write(`${built.url.slice(1)}index.html`, built.html);
      entries.push({
        url: built.url,
        alts: alternates(card),
        priority: card.arcana === "major" ? "0.6" : "0.5",
        changefreq: "monthly",
      });
    }
  }

  write("sitemap.xml", sitemap(entries));
  write("robots.txt", ROBOTS);

  console.log(
    `Generated ${entries.length} sitemap URLs, ${ALL_CARD_SEO.length * 2} card pages, 2 card indexes, robots.txt`,
  );
}

main();

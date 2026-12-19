import * as React from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";
import { alternatesFor, localeHome, type Locale } from "@/lib/locale";

/**
 * Client-side head management for the single-page routes. The static card
 * pages carry their own server-rendered head; these pages are rendered by the
 * app, so the title, description, canonical and hreflang links are set here
 * whenever the route or language changes.
 */

const SITE = "https://ipunitaro.com";

const PAGE_COPY: Record<string, { ko: { title: string; description: string }; en: { title: string; description: string }; ja: { title: string; description: string }; zh: { title: string; description: string } }> = {
  "/": {
    ko: {
      title: "이푸니타로 - 고양이 타로 리딩 | 무료 1장 타로, 4장 리딩",
      description:
        "고양이 이푸니와 함께하는 타로. 무료로 1장을 뽑아 오늘의 메시지를 확인하고, 질문에 맞춘 4장 리딩으로 과거·현재·미래·결론을 살펴보세요. 한국어·영어·일본어·중국어 지원.",
    },
    en: {
      title: "Ipunitaro - tarot with Ipuni the cat | free one-card draw and four-card reading",
      description:
        "Tarot with Ipuni the cat. Draw one card free for today's message, then explore past, present, future and conclusion with a four-card reading tuned to your question.",
    },
    ja: {
      title: "イプニタロ - 猫のタロット占い | 無料1枚引きと4枚リーディング",
      description:
        "猫のイプニと一緒に引くタロット。無料の1枚引きで今日のメッセージを見て、質問に合わせた4枚リーディングで過去・現在・未来・結論を読み解きます。",
    },
    zh: {
      title: "伊普尼塔罗 - 猫咪塔罗占卜 | 免费单张与四张解读",
      description:
        "与猫咪伊普尼一起抽塔罗。免费抽一张看今日信息，再用四张牌解读过去、现在、未来与结论。",
    },
  },
  "/daily-fortune": {
    ko: {
      title: "무료 타로 1장 뽑기 - 오늘의 타로 카드 | 이푸니타로",
      description:
        "무료로 타로 카드 1장을 뽑아 오늘의 메시지와 연애·일·금전 조언을 확인하세요. 78장 타로 카드의 정방향 의미를 바로 볼 수 있습니다.",
    },
    en: {
      title: "Free one-card tarot draw - today's card | Ipunitaro",
      description:
        "Draw one free tarot card for today's message and practical advice on love, work and money, with the upright meaning of all 78 cards.",
    },
    ja: {
      title: "無料タロット1枚引き - 今日のカード | イプニタロ",
      description: "無料でタロットを1枚引いて、今日のメッセージと恋愛・仕事・お金のアドバイスを確認できます。",
    },
    zh: {
      title: "免费塔罗单张抽取 - 今日牌 | 伊普尼塔罗",
      description: "免费抽取一张塔罗牌，查看今日信息与恋爱、工作、金钱方面的建议。",
    },
  },
  "/gallery": {
    ko: {
      title: "타로 카드 갤러리 78장 + 이푸니 - 카드 의미 한눈에 보기 | 이푸니타로",
      description:
        "메이저 아르카나 22장과 마이너 아르카나 56장, 그리고 이푸니를 슈트별로 정리한 타로 카드 갤러리입니다. 카드를 눌러 키워드와 의미를 확인하세요.",
    },
    en: {
      title: "Tarot card gallery - 78 cards + Ipuni | Ipunitaro",
      description:
        "All 22 Major Arcana and 56 Minor Arcana cards by suit, plus Ipuni the cat, with keywords and meanings for each card.",
    },
    ja: {
      title: "タロットカードギャラリー 78枚＋イプニ | イプニタロ",
      description: "大アルカナ22枚と小アルカナ56枚、さらにイプニをスート別にまとめたタロットカードギャラリーです。",
    },
    zh: {
      title: "塔罗牌图鉴 78张＋伊普尼 | 伊普尼塔罗",
      description: "按花色整理的大阿卡纳22张、小阿卡纳56张以及伊普尼猫塔罗牌图鉴，可查看每张牌的关键词与含义。",
    },
  },
  "/refund-policy": {
    ko: { title: "이용약관 및 환불규정 | 이푸니타로", description: "이푸니타로 서비스 제공 기간, 취소 및 환불 규정을 안내합니다." },
    en: { title: "Terms of Service and Refund Policy | Ipunitaro", description: "Service period, cancellation and refund policy for Ipunitaro tarot readings." },
    ja: { title: "利用規約・返金規定 | イプニタロ", description: "イプニタロのサービス提供期間、キャンセル・返金規定をご案内します。" },
    zh: { title: "服务条款与退款政策 | 伊普尼塔罗", description: "伊普尼塔罗的服务提供期限、取消与退款政策。" },
  },
  "/global-checkout": {
    ko: { title: "Checkout - Ipuni Tarot", description: "Ipuni Tarot checkout." },
    en: { title: "Checkout - Ipuni Tarot", description: "Complete your Ipuni Tarot reading purchase securely with PayPal." },
    ja: { title: "Checkout - Ipuni Tarot", description: "PayPalで安全にイプニタロのリーディングをご購入ください。" },
    zh: { title: "Checkout - Ipuni Tarot", description: "使用 PayPal 安全完成伊普尼塔罗解读购买。" },
  },
  "/paypal-fail": {
    ko: { title: "결제 취소 - Ipuni Tarot", description: "결제가 완료되지 않았습니다." },
    en: { title: "Payment not completed - Ipunitaro", description: "The payment was cancelled or could not be completed." },
    ja: { title: "決済未完了 - イプニタロ", description: "決済がキャンセルされたか完了しませんでした。" },
    zh: { title: "支付未完成 - 伊普尼塔罗", description: "支付已取消或未能完成。" },
  },
  "/paypal-success": {
    ko: { title: "결제 확인 - Ipuni Tarot", description: "결제를 확인하고 있습니다." },
    en: { title: "Payment confirmation - Ipunitaro", description: "Confirming your payment." },
    ja: { title: "決済確認 - イプニタロ", description: "決済を確認しています。" },
    zh: { title: "支付确认 - 伊普尼塔罗", description: "正在确认您的支付。" },
  },
};

const DEFAULT_COPY = {
  ko: { title: "이푸니타로 - 고양이 타로 리딩", description: "고양이 이푸니와 함께하는 타로 리딩." },
  en: { title: "Ipunitaro - tarot with Ipuni the cat", description: "Tarot reading with Ipuni the cat." },
  ja: { title: "イプニタロ - 猫のタロット占い", description: "猫のイプニと一緒に引くタロット占い。" },
  zh: { title: "伊普尼塔罗 - 猫咪塔罗占卜", description: "与猫咪伊普尼一起抽塔罗。" },
};

const NOINDEX_PATHS = [
  "/kakaopay-checkout",
  "/kakaopay",
  "/toss-checkout",
  "/toss",
  "/global-checkout",
  "/payment-success",
  "/paypal-success",
  "/paypal-fail",
  "/credit-history",
];

function setMeta(selector: string, attr: "content" | "href", value: string, create: () => HTMLElement) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function upsertMetaByName(name: string, content: string) {
  setMeta(`meta[name="${name}"]`, "content", content, () => {
    const el = document.createElement("meta");
    el.setAttribute("name", name);
    return el;
  });
}

function upsertMetaByProperty(property: string, content: string) {
  setMeta(`meta[property="${property}"]`, "content", content, () => {
    const el = document.createElement("meta");
    el.setAttribute("property", property);
    return el;
  });
}

function upsertAlternates(locale: Locale, path: string) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  for (const alt of alternatesFor(path)) {
    const el = document.createElement("link");
    el.setAttribute("rel", "alternate");
    el.setAttribute("hreflang", alt.hreflang);
    el.setAttribute("href", `${SITE}${alt.href}`);
    document.head.appendChild(el);
  }
  void locale;
}

export default function SeoHead() {
  const [location] = useLocation();
  const { language } = useLanguage();

  React.useEffect(() => {
    const locale = language as Locale;
    const path = location === "" ? "/" : location;
    const isNoIndex = NOINDEX_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
    const copy = PAGE_COPY[path]?.[locale] ?? DEFAULT_COPY[locale];
    const canonicalPath = path === "/" ? localeHome(locale) : `${localeHome(locale) === "/" ? "" : localeHome(locale)}${path}`;
    const canonical = `${SITE}${canonicalPath}`;

    document.title = copy.title;
    upsertMetaByName("description", copy.description);
    upsertMetaByName("robots", isNoIndex ? "noindex,nofollow" : "index,follow");
    setMeta('link[rel="canonical"]', "href", canonical, () => {
      const el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      return el;
    });
    upsertMetaByProperty("og:title", copy.title);
    upsertMetaByProperty("og:description", copy.description);
    upsertMetaByProperty("og:url", canonical);
    upsertMetaByProperty("og:locale", locale === "ko" ? "ko_KR" : locale === "en" ? "en_US" : locale === "ja" ? "ja_JP" : "zh_CN");
    upsertMetaByName("twitter:title", copy.title);
    upsertMetaByName("twitter:description", copy.description);

    if (isNoIndex) {
      document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    } else {
      upsertAlternates(locale, path);
    }

    document.documentElement.lang = locale;
  }, [location, language]);

  return null;
}

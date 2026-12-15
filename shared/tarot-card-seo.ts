// Static SEO content for the 78 tarot cards.
// Names and keywords come from CARD_TRANSLATIONS so the app and the static
// pages never disagree. Prose here is written once and reused by
// scripts/seo/generate.ts to build /cards/<slug> and /en/cards/<slug>.

export interface CardSeoContent {
  slug: string;
  // Must match the deck name in client/src/lib/tarot-cards.ts and the keys of
  // CARD_TRANSLATIONS in shared/tarot-translations.ts.
  deckName: string;
  arcana: "major" | "minor";
  suit?: "cups" | "wands" | "swords" | "pentacles";
  upright: { ko: string; en: string };
  reversed: { ko: string; en: string };
  love: { ko: string; en: string };
  work: { ko: string; en: string };
  advice: { ko: string; en: string };
}

export const SLUG_PREFIX = {
  ko: "/cards",
  en: "/en/cards",
} as const;

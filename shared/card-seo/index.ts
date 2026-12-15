import type { CardSeoContent } from "../tarot-card-seo";
import { MAJOR_ARCANA_SEO } from "./major";
import { CUPS_SEO } from "./cups";
import { WANDS_SEO } from "./wands";
import { SWORDS_SEO } from "./swords";
import { PENTACLES_SEO } from "./pentacles";

// 78 standard cards. The Ipuni mascot card in the deck is not part of the
// Rider-Waite-Smith set, so it has no card page.
export const ALL_CARD_SEO: CardSeoContent[] = [
  ...MAJOR_ARCANA_SEO,
  ...CUPS_SEO,
  ...WANDS_SEO,
  ...SWORDS_SEO,
  ...PENTACLES_SEO,
];

export function cardBySlug(slug: string): CardSeoContent | undefined {
  return ALL_CARD_SEO.find((card) => card.slug === slug);
}

export const SUIT_LABELS = {
  cups: { ko: "컵", en: "Cups" },
  wands: { ko: "완드", en: "Wands" },
  swords: { ko: "소드", en: "Swords" },
  pentacles: { ko: "펜타클", en: "Pentacles" },
} as const;

import type { TarotCard } from "@shared/schema";
import { getCardTranslation } from "../../../shared/tarot-translations";
import { DAILY_GUIDANCE } from "./daily-card-guidance";
import { DAILY_GUIDANCE_ASIAN } from "./daily-card-guidance-asian";
import { DAILY_COPY, dailyLanguage } from "./daily-fortune-copy";

// Free-reading-only adapter: shared paid-reading translations remain unchanged.
export function getDailyCardContent(card: TarotCard, language: string) {
  const lang = dailyLanguage(language);
  const guidance = DAILY_GUIDANCE[card.id];
  const asian = DAILY_GUIDANCE_ASIAN[card.id];
  if (!guidance || !asian || card.id < 0 || card.id >= 78) return null;
  const translated = getCardTranslation(card.name, lang);
  const pair = lang === "ko" ? guidance.slice(0, 2)
    : lang === "en" ? guidance.slice(2, 4)
    : lang === "ja" ? asian.slice(0, 2) : asian.slice(2, 4);
  return {
    name: lang === "ko" ? card.nameKo : translated.name,
    keywords: lang === "ko" ? card.uprightMeaning : translated.keywords.join(" · "),
    meaning: lang === "ko" ? card.uprightInterpretation : translated.meaning,
    advice: pair[0],
    caution: pair[1],
  };
}

// Pure, deterministic content: no date/random/API calls on render.
export function generateDailyFortuneMessage(card: TarotCard, language: string): string {
  const copy = DAILY_COPY[dailyLanguage(language)];
  const reading = getDailyCardContent(card, language);
  if (!reading) return copy.unavailable;
  return `${copy.core}: ${reading.keywords}\n\n${copy.meaning}: ${reading.meaning}\n\n${copy.advice}: ${reading.advice}\n\n${copy.caution}: ${reading.caution}`;
}

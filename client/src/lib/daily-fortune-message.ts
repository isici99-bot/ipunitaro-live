import type { TarotCard } from "@shared/schema";
import { getCardTranslation } from "../../../shared/tarot-translations";
import { DAILY_GUIDANCE } from "./daily-card-guidance";

// Pure, deterministic content: no date/random/API calls on render.
export function generateDailyFortuneMessage(card: TarotCard, language: string): string {
  const guidance = DAILY_GUIDANCE[card.id];
  if (!guidance) return language === "ko" ? "이 카드의 해석을 찾을 수 없습니다." : "Reading unavailable for this card.";
  const [actionKo, cautionKo, actionEn, cautionEn] = guidance;
  if (language === "ko") {
    return `핵심 의미: ${card.uprightMeaning}\n\n${card.uprightInterpretation}\n\n오늘의 조언: ${actionKo}\n\n주의할 점: ${cautionKo}`;
  }
  const translated = getCardTranslation(card.name, language);
  // Preserve the existing English reading for non-Korean visitors, while
  // reusing their localized card meaning instead of unrelated random prose.
  return `${translated.name}: ${translated.meaning}\n\nToday's advice: ${actionEn}\n\nCaution: ${cautionEn}`;
}

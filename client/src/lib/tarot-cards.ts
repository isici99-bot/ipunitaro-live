import { TarotCard } from "@shared/schema";

// 깨끗한 타로 카드 데이터 구조
// WebP 형식의 새로운 카드들을 위한 준비

export const TAROT_CARDS: TarotCard[] = [
  // 임시 더미 카드 - 새로운 카드 업로드 전까지 앱 크래시 방지용
  {
    id: 0,
    name: "Placeholder Card",
    nameKo: "임시 카드",
    type: "major",
    uprightMeaning: "새로운 카드 준비 중",
    reversedMeaning: "새로운 카드 준비 중",
    uprightInterpretation: "새로운 카드 시스템을 준비하고 있습니다. 곧 더욱 정확한 타로 리딩을 제공해드릴 수 있습니다.",
    reversedInterpretation: "새로운 카드 시스템을 준비하고 있습니다.",
    keywords: ["준비", "대기", "새로움"],
    imageUrl: "/src/assets/world2_1750916786041.webp" // 임시로 기존 이미지 사용
  }
];

// 필수 함수들
export function generateOverallReading(cards: any[], isPremium: boolean = false): string {
  if (isPremium) {
    return getCjtTarotMasterStyleInterpretation(cards);
  } else {
    return getSimpleInterpretation(cards);
  }
}

function getSimpleInterpretation(cards: any[]): string {
  if (cards.length === 0) {
    return "새로운 카드들이 준비되면 리딩이 가능합니다.";
  }
  
  let interpretation = "";
  interpretation += "**카드 종합 분석**\n\n";
  interpretation += "현재 새로운 카드 시스템을 준비 중입니다.\n\n";
  interpretation += "**종합 메시지**\n\n";
  interpretation += "새로운 카드들로 더욱 정확한 타로 리딩을 제공할 예정입니다.";
  
  return interpretation;
}

function getCjtTarotMasterStyleInterpretation(cards: any[]): string {
  if (cards.length === 0) {
    return "새로운 카드들이 준비되면 전문적인 리딩이 가능합니다.";
  }
  
  return "전문적인 타로 해석을 위해 새로운 카드 시스템을 준비 중입니다.";
}

function analyzeCardCombination(cards: any[]): string {
  return "새로운 카드 시스템으로 더욱 정확한 분석을 제공할 예정입니다.";
}

export function generatePersonalizedReading(userQuestion: string, cardNames: string[]): string {
  return `${userQuestion}에 대한 답변을 위해 새로운 카드 시스템을 준비 중입니다. 곧 더욱 정확한 맞춤형 리딩을 제공해드릴 수 있습니다.`;
}

export function generateRandomPosition(): 'upright' | 'reversed' {
  return 'upright'; // 항상 정방향으로 고정
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
  if (!card) return "새로운 카드가 준비되면 해석이 가능합니다.";
  return card.uprightInterpretation; // 항상 정방향 해석만 사용
}

export function shuffleCards(cards: TarotCard[]): TarotCard[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
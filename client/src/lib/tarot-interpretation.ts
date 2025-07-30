import { SelectedCard } from "@shared/schema";

export interface CardInterpretation {
  position: string;
  card: string;
  meaning: string;
  advice: string;
}

// 간단한 타로 해석 생성
export function generateCardInterpretation(selectedCard: SelectedCard, position: string): CardInterpretation {
  const positionMeanings = {
    '과거': '당신이 지나온 길과 현재 상황의 뿌리를 보여줍니다',
    '현재': '지금 당신이 직면한 상황과 내면의 상태를 나타냅니다', 
    '미래': '앞으로 다가올 변화와 기회를 암시합니다',
    '결론': '전체 상황의 최종 결과와 방향을 제시합니다'
  };

  return {
    position,
    card: selectedCard.card.nameKo,
    meaning: selectedCard.card.uprightMeaning,
    advice: `${selectedCard.card.nameKo}는 ${positionMeanings[position as keyof typeof positionMeanings] || '특별한 의미'}를 가지고 있습니다. ${selectedCard.card.uprightInterpretation}`
  };
}

// 전체 리딩 생성
export function generateOverallReading(selectedCards: SelectedCard[]): string {
  if (selectedCards.length !== 4) return '';

  const positions = ['과거', '현재', '미래', '결론'];
  const interpretations = selectedCards.map((card, index) => 
    generateCardInterpretation(card, positions[index])
  );

  let reading = '🔮 **종합 해석** 🔮\n\n';
  
  interpretations.forEach((interp, index) => {
    reading += `**${interp.position}**: ${interp.card}\n`;
    reading += `${interp.advice}\n\n`;
  });

  reading += '**전체적인 메시지**\n';
  reading += `${selectedCards[0].card.nameKo}에서 시작된 여정이 ${selectedCards[3].card.nameKo}로 이어지는 흐름을 보여줍니다. `;
  reading += '현재의 상황을 지혜롭게 받아들이고, 미래를 향한 긍정적인 변화를 준비하세요. ';
  reading += '타로가 제시하는 길을 따라 한 걸음씩 나아가면 원하는 결과를 얻을 수 있을 것입니다.';

  return reading;
}

// 카드 조합 분석
export function analyzeCardCombination(selectedCards: SelectedCard[]): string {
  const majorCount = selectedCards.filter(card => card.card.type === 'major').length;
  const minorCount = selectedCards.filter(card => card.card.type === 'minor').length;

  let analysis = '';
  
  if (majorCount >= 3) {
    analysis += '메이저 아르카나가 많이 나타나 큰 변화와 중요한 전환점을 의미합니다. ';
  } else if (minorCount >= 3) {
    analysis += '마이너 아르카나가 주를 이루어 일상적인 변화와 실용적인 조언을 제공합니다. ';
  }

  // 슈트 분석 (컵, 소드, 완드, 펜타클)
  const suits = selectedCards
    .filter(card => card.card.suit)
    .map(card => card.card.suit);
  
  const suitCounts = suits.reduce((acc, suit) => {
    acc[suit!] = (acc[suit!] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dominantSuit = Object.entries(suitCounts)
    .sort(([,a], [,b]) => b - a)[0];

  if (dominantSuit && dominantSuit[1] >= 2) {
    const suitMeanings = {
      'cups': '감정과 관계에 중점을 둔 해석',
      'swords': '생각과 의사소통의 중요성',
      'wands': '열정과 창의적 에너지',
      'pentacles': '물질적 안정과 실용적 접근'
    };
    analysis += suitMeanings[dominantSuit[0] as keyof typeof suitMeanings] || '';
  }

  return analysis;
}
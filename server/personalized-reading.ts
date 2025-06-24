// Server-side personalized reading logic (without asset imports)

export function generatePersonalizedReading(userQuestion: string, cardNames: string[]): string {
  if (cardNames.length !== 3) {
    throw new Error("3장의 카드가 필요합니다.");
  }

  // 카드 조합별 해석 패턴
  const cardCombinations = {
    // 사랑 관련 조합
    love: {
      patterns: ['연인', '컵', '사랑', '관계', '결혼', '이별'],
      advice: '감정적 균형과 소통이 중요한 시기입니다.',
      caution: '성급한 결정보다는 상대방의 마음을 이해하려 노력하세요.'
    },
    // 사업/재정 관련 조합
    business: {
      patterns: ['펜타클', '완드', '황제', '마법사', '사업', '돈', '직업'],
      advice: '실용적인 접근과 꾸준한 노력이 성공의 열쇠입니다.',
      caution: '과도한 욕심보다는 안정적인 성장을 추구하세요.'
    },
    // 영적 성장 관련 조합
    spiritual: {
      patterns: ['은둔자', '별', '달', '태양', '절제', '심판'],
      advice: '내면의 소리에 귀 기울이고 직관을 신뢰하세요.',
      caution: '현실을 외면하지 말고 균형을 유지하는 것이 중요합니다.'
    }
  };

  // 질문과 카드에서 주제 파악
  const questionLower = userQuestion.toLowerCase();
  const cardsText = cardNames.join(' ').toLowerCase();
  
  let theme = 'general';
  let themeData = { advice: '현재 상황을 객관적으로 파악하고 신중하게 행동하세요.', caution: '감정적 판단보다는 이성적 사고를 바탕으로 결정하시기 바랍니다.' };
  
  // 주제별 분류
  if (questionLower.includes('사랑') || questionLower.includes('연애') || questionLower.includes('결혼') || 
      cardsText.includes('연인') || cardsText.includes('컵')) {
    theme = 'love';
    themeData = cardCombinations.love;
  } else if (questionLower.includes('사업') || questionLower.includes('돈') || questionLower.includes('직업') ||
             cardsText.includes('펜타클') || cardsText.includes('완드')) {
    theme = 'business';
    themeData = cardCombinations.business;
  } else if (questionLower.includes('영적') || questionLower.includes('성장') || questionLower.includes('깨달음') ||
             cardsText.includes('은둔자') || cardsText.includes('별') || cardsText.includes('달')) {
    theme = 'spiritual';
    themeData = cardCombinations.spiritual;
  }

  // 카드 조합 해석
  const cardAnalysis = analyzeThreeCardCombination(cardNames);
  
  // 맞춤형 리딩 생성 (200-300자)
  const reading = `${userQuestion}에 대한 답변입니다. 

${cardNames[0]}은 현재 상황이 ${getCardMeaning(cardNames[0])}을 나타내고 있으며, ${cardNames[1]}은 ${getCardMeaning(cardNames[1])}라는 영향을 받고 있음을 보여줍니다. ${cardNames[2]}는 ${getCardMeaning(cardNames[2])}의 에너지를 통해 해결책을 제시합니다.

${cardAnalysis} ${themeData.advice}

**주의사항:** ${themeData.caution}

이 세 장의 카드가 함께 나타내는 메시지를 깊이 받아들이시면 원하시는 결과를 얻을 수 있을 것입니다.`;

  return reading;
}

// 카드 이름으로 간단한 의미 추출
function getCardMeaning(cardName: string): string {
  const meanings = {
    '바보': '새로운 시작과 모험',
    '마법사': '의지력과 창조력',
    '여제': '풍요로움과 창조성',
    '황제': '권위와 안정',
    '연인': '선택과 조화',
    '전차': '의지와 승리',
    '죽음': '변화와 재생',
    '악마': '유혹과 속박',
    '탑': '급작스런 변화',
    '별': '희망과 영감',
    '달': '직관과 무의식',
    '태양': '성공과 기쁨',
    '세계': '완성과 성취',
    '컵': '감정과 관계',
    '완드': '열정과 행동',
    '검': '사고와 갈등',
    '펜타클': '물질과 안정'
  };
  
  // 카드 이름에서 키워드 찾기
  for (const [key, value] of Object.entries(meanings)) {
    if (cardName.includes(key)) {
      return value;
    }
  }
  
  return '균형과 조화';
}

// 3장 카드 조합 분석
function analyzeThreeCardCombination(cardNames: string[]): string {
  const [card1, card2, card3] = cardNames;
  
  // 카드 조합별 특별한 의미
  const combinations = [
    {
      pattern: ['바보', '마법사', '세계'],
      meaning: '완전한 여정의 시작부터 완성까지를 나타내는 강력한 조합입니다.'
    },
    {
      pattern: ['연인', '컵', '태양'],
      meaning: '사랑에서 큰 성취와 행복을 얻을 수 있는 매우 긍정적인 조합입니다.'
    },
    {
      pattern: ['탑', '죽음', '별'],
      meaning: '큰 변화 후 새로운 희망을 찾게 되는 전환점의 조합입니다.'
    }
  ];
  
  // 패턴 매칭
  for (const combo of combinations) {
    if (combo.pattern.every(pattern => cardNames.some(name => name.includes(pattern)))) {
      return combo.meaning;
    }
  }
  
  return `${card1}, ${card2}, ${card3}의 조합은 과거-현재-미래의 흐름을 보여주며, 각 단계에서의 교훈을 통해 성장할 수 있음을 의미합니다.`;
}
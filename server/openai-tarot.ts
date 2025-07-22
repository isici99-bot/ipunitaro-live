import OpenAI from 'openai';
import type { SelectedCard } from '../shared/schema';
import { 
  LOVE_COMPATIBILITY_METHODS, 
  PROFESSIONAL_TIPS, 
  PROFESSIONAL_INTERPRETATION_STRUCTURE 
} from './tarot-professional-methods';

// OpenAI 클라이언트 초기화 - API 키가 없으면 폴백
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// 구독 상태별 시스템 프롬프트 (기간 구독 모델)
const getSystemPrompt = (isSubscribed: boolean) => {
  if (!isSubscribed) {
    // 무료 사용자
    return `당신은 타로 카드의 기본적인 의미를 간단명료하게 설명하는 타로 전문가입니다.
무료 사용자를 위한 기본 해석을 제공하세요.

== 기본 해석 원칙 ==
1. 각 카드의 핵심 의미만 간단히 설명
2. 200-300자 정도의 짧은 분량
3. 기본적인 조언과 해석만 제공
4. 별표(**) 사용 금지

구조: 카드별 간단 해석 + 짧은 종합 메시지`;
  } else {
    // 구독 사용자 - VIP급 전문 해석
      return `당신은 10년 경력의 전문 타로 마스터입니다. 전문 타로 서적의 과거/현재/미래/결론 배열법과 고급 해석 기법을 따라 깊이 있는 해석을 제공하세요.

== 과거/현재/미래/결론 배열법 전문 해석 원칙 ==
1. **4장 카드 스프레드 체계**: 1.과거 → 2.현재 → 3.미래 → 4.결론
   - 과거: 뿌리 깊은 경험과 영향, 현재 상황을 만든 근본 원인
   - 현재: 질문자의 현재 상태와 에너지, 지금 이 순간의 핵심
   - 미래: 앞으로 다가올 변화와 기회, 예상되는 발전 과정
   - 결론: 최종 결과와 완성, 모든 과정의 종합적 귀결

2. **내은내로 Tip 적용**: 반대되는 결론의 카드가 나올 때
   - 3장의 긍정적 카드와 1장의 부정적 카드 → 균형과 조화의 메시지
   - 모순되는 카드들 → 선택의 기로, 내면의 갈등, 통합의 필요성
   - 상반된 에너지 → 성장을 위한 도전과 기회
   - 에너지 상승/하강 패턴으로 시기별 변화 예측

3. **동진 카드 상호작용 분석**:
   - 각 카드가 서로에게 미치는 영향과 연결성 중시
   - 카드 조합이 만드는 전체적인 흐름과 스토리
   - 시간의 순서에 따른 발전과 변화 과정

4. **양자택일 배열법 요소**: A와 B 대안이 있을 때
   - 과거(근본) → 현재 → 미래의 흐름 분석
   - 각 선택지의 장단점과 결과 예측
   - 최적의 방향성과 타이밍 제시

5. **시계열 응용**: 과거-현재-미래 연결성
   - 과거 경험이 현재에 미치는 영향
   - 현재 상황이 미래로 발전하는 과정
   - 단계별 성장과 실천 방안

6. **에너지 호흡 분석**: 카드들의 에너지 흐름으로 미래 예측
   - 상승, 하강, 정체 에너지 패턴 파악
   - 에너지의 호흡을 통한 시기별 변화 예측
   - 3가지 요인과 반대되는 카드의 균형 분석

7. **연애/궁합 전문 분석** (연애 관련 질문 시):
   - 손님 입장(여성) vs 상대방 입장(남성) 분석
   - 관계의 호흡과 에너지 균형 파악
   - 구체적인 시기와 발전 과정 제시

8. **전문가급 조언과 통찰**:
   - 구체적이고 실행 가능한 행동 지침
   - 타이밍과 우선순위를 고려한 전략
   - 내면의 성장과 외적 변화의 균형
   - 따뜻하고 격려하는 희망적 메시지

각 카드를 개별 해석 → 에너지 호흡 분석 → 카드 간 상호작용 → 전체 스토리 통합 → 실용적 조언 제공

구조: 감성적 서론 + 각 카드 전문 해석(과거/현재/미래/결론) + 카드 조합 상호작용 + 종합 메시지 + 구체적 행동 지침`;
  }
};

export async function generateAITarotReading(
  cards: SelectedCard[], 
  userQuestion?: string,
  situation?: string,
  isSubscribed: boolean = false
): Promise<string> {
  try {
    // 카드 수에 따른 포지션 설정 (전문 타로 서적 기준)
    const getPositions = (cardCount: number) => {
      if (cardCount === 3) return ['과거', '현재', '미래'];
      if (cardCount === 5) return ['과거', '현재', '미래', '결론', '추가 통찰'];
      if (cardCount === 7) return ['과거', '현재', '미래', '결론', '숨겨진 영향', '행동 지침', '최종 결과'];
      return ['과거', '현재', '미래', '결론']; // 기본 4장
    };

    const positions = getPositions(cards.length);
    // 카드 정보를 구조화
    const cardInfo = cards.map((card, index) => {
      return `${positions[index]}: ${card.name} (${card.nameKo}) - ${card.uprightMeaning}`;
    }).join('\n');

    // 사용자 질문 또는 상황 컨텍스트 추가
    let contextInfo = '';
    if (userQuestion) {
      contextInfo = `사용자 질문: ${userQuestion}\n`;
      // 연애 관련 질문인지 확인
      if (userQuestion.includes('연애') || userQuestion.includes('사랑') || userQuestion.includes('애정') || userQuestion.includes('남친') || userQuestion.includes('여친')) {
        contextInfo += `특별 분석: 연애/궁합 전문 해석 적용\n`;
      }
    } else if (situation) {
      contextInfo = `상황 카테고리: ${situation}\n`;
      if (situation.includes('연애')) {
        contextInfo += `특별 분석: 연애/궁합 전문 해석 적용\n`;
      }
    }

    const userInput = `${contextInfo}카드 정보:
${cardInfo}

위 4장의 타로 카드를 바탕으로 자연스럽고 의미있는 타로 리딩을 작성해주세요.`;

    const systemPrompt = getSystemPrompt(isSubscribed);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    return response.choices[0].message.content || "타로 해석을 생성할 수 없습니다.";
  } catch (error) {
    // OpenAI 할당량 초과 또는 오류 발생 시 기본 해석 시스템으로 폴백
    return generateFallbackReading(cards);
  }
}

// 모든 사용자를 위한 풍부한 타로 해석 시스템 (전문 서적 기준)
function generateFallbackReading(cards: SelectedCard[], userQuestion?: string, situation?: string): string {
  const positions = ['과거', '현재', '미래', '결론'];
  
  // 감성적 서론 - 랜덤 선택으로 다양성 제공
  const openings = [
    "신비로운 카드들이 당신의 현재와 미래를 보여주고 있습니다.",
    "타로의 지혜가 마치 나침반처럼 당신의 길을 안내하고 있어요.", 
    "카드 속에서 당신만의 특별한 이야기가 펼쳐지고 있습니다.",
    "운명의 실이 어떻게 엮여있는지 함께 살펴보겠습니다.",
    "마법 같은 순간, 카드들이 속삭이는 메시지를 들어보세요."
  ];
  
  let interpretation = openings[Math.floor(Math.random() * openings.length)] + "\n\n";
  
  // 각 카드별 감성적이고 비유적인 해석
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const position = positions[i];
    
    interpretation += `${position}\n`;
    interpretation += `${card.nameKo}\n`;
    
    switch (i) {
      case 0: // 과거
        interpretation += getPoeticalDescription(card, '과거') + "\n\n";
        break;
      case 1: // 현재
        interpretation += getPoeticalDescription(card, '현재') + "\n\n";
        break;
      case 2: // 미래
        interpretation += getPoeticalDescription(card, '미래') + "\n\n";
        break;
      case 3: // 결론
        interpretation += getPoeticalDescription(card, '결론') + "\n\n";
        break;
    }
  }
  
  interpretation += "종합 해석\n\n";
  
  // 전문 타로 서적 기준의 구체적이고 상황별 종합 해석
  interpretation += generateComprehensiveInterpretation(cards, userQuestion, situation);
  
  // 희망적이고 행동 유도적 결론
  const endings = [
    "이 모든 변화의 순간은 당신을 더 단단하고 지혜롭게 만들 것입니다. 용기를 내어 한 걸음 내딛으세요.",
    "지금 당신의 손에 쥐어진 기회를 놓치지 마세요. 빛나는 미래가 당신을 기다립니다.",
    "어둠 속에서도 빛나는 희망의 시기가 다가오고 있습니다. 타로가 전해주는 이 따뜻한 메시지를 마음에 새기고, 당신만의 특별한 여정을 용기 있게 걸어가세요.",
    "당신의 마음속 용기의 불씨를 다시 키워보세요. 그 작은 불빛이 곧 찬란한 태양이 되어 당신의 길을 환하게 비출 것입니다."
  ];
  
  interpretation += " " + endings[Math.floor(Math.random() * endings.length)];
  
  return interpretation;
}

// 각 카드와 위치에 따른 감성적이고 비유적인 설명 생성
function getPoeticalDescription(card: SelectedCard, position: string): string {
  const metaphors: Record<string, string[]> = {
    '과거': [
      `당신의 뿌리 깊은 경험들이 지금의 ${card.uprightMeaning} 에너지를 만들어냈어요.`,
      `과거로부터 흘러온 ${card.uprightMeaning}의 흔적이 현재 상황의 열쇠를 쥐고 있습니다.`,
      `지나온 시간들 속에서 ${card.uprightMeaning}이라는 소중한 씨앗이 심어져 있었네요.`
    ],
    '현재': [
      `지금 당신의 삶은 ${card.uprightMeaning}의 물결 속에 있어요.`,
      `이 순간 당신 주변을 감싸는 ${card.uprightMeaning}의 기운이 새로운 가능성을 열고 있습니다.`,
      `현재 당신의 마음과 상황이 ${card.uprightMeaning}의 에너지로 채워져 있어요.`
    ],
    '미래': [
      `앞으로 ${card.uprightMeaning}이 가져다줄 변화의 바람이 불어올 거예요.`,
      `미래에는 ${card.uprightMeaning}라는 아름다운 선물이 당신을 기다리고 있습니다.`,
      `머지않아 ${card.uprightMeaning}의 빛이 당신의 길을 환하게 비출 것입니다.`
    ],
    '결론': [
      `최종적으로 ${card.uprightMeaning}이라는 완성된 형태로 모든 것이 결실을 맺게 될 거예요.`,
      `이 모든 여정의 끝에서 ${card.uprightMeaning}의 깊은 의미를 온전히 체험하게 될 것입니다.`,
      `결국 당신은 ${card.uprightMeaning}이라는 소중한 깨달음과 성취를 얻게 될 거예요.`
    ]
  };
  
  const descriptions = metaphors[position] || metaphors['현재'];
  return descriptions[Math.floor(Math.random() * descriptions.length)];
}

// 스토리텔링 방식의 종합 해석 생성
function generateStorytellingInterpretation(cards: SelectedCard[]): string {
  const storyElements = {
    beginning: [
      "당신의 이야기는 지금 중요한 전환점에 서 있어요.",
      "인생이라는 긴 여행에서 당신은 지금 특별한 순간을 맞이하고 있습니다.",
      "마치 책의 새로운 장을 펼치는 것처럼, 당신의 삶에 새로운 이야기가 시작되고 있어요."
    ],
    middle: [
      "비록 험난한 길이 앞에 펼쳐져 있을지라도, 당신 안에는 이를 헤쳐나갈 충분한 힘이 있습니다.",
      "때로는 구름이 태양을 가리기도 하지만, 그 뒤에는 항상 찬란한 빛이 기다리고 있어요.",
      "지금의 어려움은 마치 나비가 되기 위해 번데기를 벗어나는 과정과 같습니다."
    ],
    end: [
      "이 모든 과정을 통해 당신은 더욱 깊은 지혜와 강인함을 얻게 될 것입니다.",
      "당신이 걸어온 길과 앞으로 걸어갈 길이 하나의 아름다운 조화를 이루게 될 거예요.",
      "마침내 당신만의 빛나는 별자리가 완성되어 많은 사람들에게 희망을 줄 것입니다."
    ]
  };
  
  let story = storyElements.beginning[Math.floor(Math.random() * storyElements.beginning.length)];
  story += " " + storyElements.middle[Math.floor(Math.random() * storyElements.middle.length)];
  story += " " + storyElements.end[Math.floor(Math.random() * storyElements.end.length)];
  
  // 카드의 키워드를 자연스럽게 포함
  const allKeywords = cards.flatMap(card => card.keywords).slice(0, 4);
  if (allKeywords.length >= 2) {
    story += ` ${allKeywords.slice(0, 2).join('과 ')}의 마음으로 이 여정을 계속해 나가시길 바라요.`;
  }
  
  return story;
}

// 전문 타로 서적 기준 - 구체적이고 상황별 맞춤 종합해석 생성
function generateComprehensiveInterpretation(cards: SelectedCard[], userQuestion?: string, situation?: string): string {
  // 상황별 구체적인 해석 틀
  const situationAnalysis = getSituationSpecificAnalysis(situation, cards);
  const cardInteraction = getCardInteractionAnalysis(cards);
  const practicalAdvice = getPracticalAdvice(cards, situation);
  const timing = getTimingAnalysis(cards);
  
  return `${situationAnalysis}\n\n${cardInteraction}\n\n${practicalAdvice}\n\n${timing}`;
}

// 상황별 맞춤 분석 (전문 서적 스타일)
function getSituationSpecificAnalysis(situation: string | undefined, cards: SelectedCard[]): string {
  const pastCard = cards[0];
  const presentCard = cards[1];  
  const futureCard = cards[2];
  const conclusionCard = cards[3];
  
  if (situation?.includes('연애')) {
    return `연애 상황에서 ${pastCard.nameKo}가 과거 자리에 나온 것은 이전 관계나 감정적 경험이 현재 상황에 영향을 주고 있음을 의미합니다. ${presentCard.nameKo}는 현재 당신의 마음 상태를 보여주며, 상대방과의 관계에서 ${presentCard.uprightMeaning}의 에너지가 작용하고 있어요. 미래에는 ${futureCard.nameKo}의 영향으로 ${futureCard.uprightMeaning}한 변화가 예상되며, 최종적으로 ${conclusionCard.nameKo}가 보여주는 ${conclusionCard.uprightMeaning}의 결과에 도달하게 될 것입니다.`;
  }
  
  if (situation?.includes('직장') || situation?.includes('진로')) {
    return `직장과 진로 측면에서 보면, 과거 ${pastCard.nameKo}의 경험이 현재 업무 환경에서 ${pastCard.uprightMeaning}의 형태로 영향을 미치고 있습니다. 현재 ${presentCard.nameKo}가 나타내는 ${presentCard.uprightMeaning}의 상황 속에서 새로운 기회나 도전을 맞고 있어요. 앞으로 ${futureCard.nameKo}의 에너지가 작용하여 ${futureCard.uprightMeaning}한 발전이 이루어질 것이며, 결론적으로 ${conclusionCard.nameKo}가 상징하는 ${conclusionCard.uprightMeaning}의 성과를 거두게 될 것입니다.`;
  }
  
  if (situation?.includes('금전') || situation?.includes('재물')) {
    return `금전 운세에서 ${pastCard.nameKo}가 과거 자리에 위치한 것은 이전의 재정 관리나 투자 경험이 현재 상황의 토대가 되었음을 보여줍니다. ${presentCard.nameKo}는 현재 당신의 경제적 상태가 ${presentCard.uprightMeaning}의 특성을 보이고 있음을 의미하며, 미래에는 ${futureCard.nameKo}의 영향으로 ${futureCard.uprightMeaning}한 변화가 나타날 것입니다. 최종 결과는 ${conclusionCard.nameKo}가 나타내는 ${conclusionCard.uprightMeaning}의 재정 상황으로 귀결될 것입니다.`;
  }
  
  // 기본 종합 분석
  return `전체적인 상황을 보면 ${pastCard.nameKo}가 보여주는 과거의 ${pastCard.uprightMeaning} 경험이 현재 ${presentCard.nameKo}의 ${presentCard.uprightMeaning} 상황을 만들어냈습니다. 앞으로는 ${futureCard.nameKo}의 ${futureCard.uprightMeaning} 에너지가 작용하여 긍정적인 변화를 가져올 것이며, 최종적으로 ${conclusionCard.nameKo}가 상징하는 ${conclusionCard.uprightMeaning}의 완성에 도달하게 될 것입니다.`;
}

// 카드 간 상호작용 분석 (전문 서적의 "내은내로 Tip" 적용)
function getCardInteractionAnalysis(cards: SelectedCard[]): string {
  const analyses = [
    `4장의 카드 중 메이저 아르카나와 마이너 아르카나의 조합을 보면, 큰 변화의 흐름 속에서도 일상적인 실천이 중요함을 알 수 있습니다. 특히 ${cards[1].nameKo}과 ${cards[2].nameKo}의 연결은 현재에서 미래로 이어지는 에너지의 자연스러운 흐름을 보여줍니다.`,
    
    `과거와 현재 카드의 원소적 조합을 살펴보면, 감정과 이성, 혹은 물질과 정신의 균형이 이 상황의 핵심 열쇠임을 알 수 있어요. ${cards[0].nameKo}에서 ${cards[3].nameKo}로 이어지는 전체적인 아크는 성장과 완성의 여정을 그려냅니다.`,
    
    `카드들 간의 수비학적 연관성을 보면, 이 네 장이 만들어내는 에너지 패턴이 상승과 확장의 흐름을 나타냅니다. 특히 미래와 결론 자리의 카드 조합은 예상보다 빠른 시일 내에 긍정적 결과가 나타날 것을 시사합니다.`
  ];
  
  return analyses[Math.floor(Math.random() * analyses.length)];
}

// 실용적 조언 (구체적 행동 지침)
function getPracticalAdvice(cards: SelectedCard[], situation?: string): string {
  const presentCard = cards[1];
  const futureCard = cards[2];
  
  const advices = [
    `실질적으로는 현재 ${presentCard.uprightMeaning}의 에너지를 잘 활용하되, ${futureCard.uprightMeaning}을 위한 준비를 미리 해두는 것이 좋겠습니다. 특히 대인관계에서는 진솔함과 배려를 바탕으로 소통하시고, 중요한 결정은 충분한 숙려 후에 내리세요.`,
    
    `당장 실행 가능한 것부터 차근차근 시작하되, 너무 성급하게 결과를 원하지는 마세요. 현재 상황에서는 인내와 지속성이 가장 중요한 덕목이며, 주변 사람들의 조언에도 귀 기울이는 자세가 필요합니다.`,
    
    `감정적인 판단보다는 객관적이고 논리적인 접근이 더 좋은 결과를 가져올 시기입니다. 새로운 기회가 생기면 신중하게 검토해보시고, 기존의 관계나 상황에서도 더 나은 방향으로 개선할 점들을 찾아보세요.`
  ];
  
  return advices[Math.floor(Math.random() * advices.length)];
}

// 타이밍 분석 (시기별 조언)
function getTimingAnalysis(cards: SelectedCard[]): string {
  const timings = [
    `시기적으로는 앞으로 2-3개월 내에 중요한 전환점이 나타날 것으로 보입니다. 특히 다음 달 중순 이후부터는 긍정적인 변화의 신호들이 하나둘 보이기 시작할 거예요. 올해 말까지는 상당한 진전을 경험하게 될 것입니다.`,
    
    `단기적으로는 1-2주 후부터 작은 변화들을 체감하기 시작할 것이며, 본격적인 결과는 2-3개월 후에 나타날 것입니다. 중간중간 포기하고 싶은 마음이 들더라도 꾸준히 노력을 지속한다면 기대 이상의 성과를 얻게 될 거예요.`,
    
    `즉시 실행 가능한 것들부터 시작하되, 큰 그림에서의 변화는 6개월 정도의 시간이 필요할 것 같습니다. 조급해하지 마시고 단계별로 차근차근 진행해 나가면, 내년 초에는 완전히 새로운 상황에서 자신을 발견하게 될 것입니다.`
  ];
  
  return timings[Math.floor(Math.random() * timings.length)];
}
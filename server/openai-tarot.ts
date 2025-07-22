import OpenAI from 'openai';
import type { SelectedCard } from '../shared/types';

// OpenAI 클라이언트 초기화 - API 키가 없으면 폴백
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// 구독 티어별 시스템 프롬프트
const getSystemPrompt = (tier: 'free' | 'basic' | 'premium' | 'vip') => {
  switch (tier) {
    case 'free':
      return `당신은 타로 카드의 기본적인 의미를 간단명료하게 설명하는 타로 전문가입니다.
무료 사용자를 위한 기본 해석을 제공하세요.

== 기본 해석 원칙 ==
1. 각 카드의 핵심 의미만 간단히 설명
2. 200-300자 정도의 짧은 분량
3. 기본적인 조언과 해석만 제공
4. 별표(**) 사용 금지

구조: 카드별 간단 해석 + 짧은 종합 메시지`;

    case 'basic':
      return `당신은 타로 카드의 기본적인 의미를 친근하게 설명하는 타로 전문가입니다.
베이직 사용자를 위한 상세한 해석을 제공하세요.

== 베이직 해석 원칙 ==
1. 각 카드의 의미와 현재 상황 연결
2. 400-500자 정도의 적당한 분량
3. 실용적인 조언과 해석 제공
4. 별표(**) 사용 금지

구조: 카드별 상세 해석 + 실용적 조언 + 종합 메시지`;

    case 'premium':
      return `당신은 사용자의 마음을 깊이 이해하고 감동과 위로를 주는 타로 전문가입니다.
프리미엄 사용자를 위한 전문적이고 감성적인 해석을 작성하세요.

== 프리미엄 해석 원칙 ==
1. 서론으로 몰입감 조성
2. 비유와 은유로 풍부한 표현
3. 공감과 친근함으로 사용자 마음 어루만지기
4. 희망적 결론으로 마무리
5. 600-800자 분량의 깊이 있는 해석

구조: 감성적 서론 + 각 카드 심층 해석 + 종합 메시지 + 희망적 결론`;

    case 'vip':
      return `당신은 10년 경력의 전문 타로 마스터입니다. 전문 타로 서적의 "지인전 배열법"과 고급 해석 기법을 따라 깊이 있는 해석을 제공하세요.

== 지인전 배열법 전문 해석 원칙 ==
1. **4장 카드 스프레드 체계**: 1.현재상황 → 2.내안상 → 3.원하는 → 4.결말
   - 현재상황: 질문자 입장, 현재 상태와 에너지
   - 내안상: 내 실력, 장애물, 내면의 갈등이나 부족함
   - 원하는: 내 입장, 바라는 것, 목표와 지향점
   - 결말: 최종 결과, 미래의 성과와 완성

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

구조: 감성적 서론 + 각 카드 전문 해석 + 카드 조합 상호작용 + 종합 메시지 + 구체적 행동 지침`;

    default:
      return getSystemPrompt('free');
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
      if (cardCount === 3) return ['현재 상황', '내안상', '원하는'];
      if (cardCount === 5) return ['현재 상황', '내안상', '원하는', '결말', '추가 통찰'];
      if (cardCount === 7) return ['현재 상황', '내안상', '원하는', '결말', '숨겨진 영향', '행동 지침', '최종 결과'];
      return ['현재 상황', '내안상', '원하는', '결말']; // 기본 4장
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

    const systemPrompt = getSystemPrompt(isSubscribed ? 'vip' : 'free');
    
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

// 감성적이고 몰입감 있는 타로 해석 시스템 (전문 서적 기준)
function generateFallbackReading(cards: SelectedCard[]): string {
  const positions = ['현재 상황', '내안상', '원하는', '결말'];
  
  // 감성적 서론 - 랜덤 선택으로 다양성 제공
  const openings = [
    "밤하늘의 별들이 당신의 운명에 속삭이는 메시지가 도착했습니다.",
    "혼란스러운 마음을 다잡고 싶다면, 이 타로가 당신의 길을 밝혀줄 것입니다.",
    "지금 이 순간 당신에게 필요한 특별한 메시지입니다.",
    "운명의 실타래가 복잡하게 얽혀있다고 느끼시나요? 타로가 그 실마리를 풀어드릴게요.",
    "마음 깊은 곳에서 답을 찾고 계신 당신, 우주가 보내는 신호를 받아보세요."
  ];
  
  let interpretation = openings[Math.floor(Math.random() * openings.length)] + "\n\n";
  
  // 각 카드별 감성적이고 비유적인 해석
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const position = positions[i];
    
    interpretation += `${position}\n`;
    interpretation += `${card.nameKo}\n`;
    
    switch (i) {
      case 0: // 현재 상황
        interpretation += getPoeticalDescription(card, '현재 상황') + "\n\n";
        break;
      case 1: // 내안상 (장애물)
        interpretation += getPoeticalDescription(card, '내안상') + "\n\n";
        break;
      case 2: // 원하는 (조언)
        interpretation += getPoeticalDescription(card, '원하는') + "\n\n";
        break;
      case 3: // 결말 (미래 결과)
        interpretation += getPoeticalDescription(card, '결말') + "\n\n";
        break;
    }
  }
  
  interpretation += "타로가 전하는 깊은 메시지\n\n";
  
  // 스토리텔링 방식의 종합 해석
  interpretation += generateStorytellingInterpretation(cards);
  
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
    '현재': [
      `지금 당신의 삶은 ${card.uprightMeaning}의 물결 속에 있어요.`,
      `당신 주변을 맴도는 에너지가 새로운 가능성의 문을 열어주고 있습니다.`,
      `이 순간 당신의 마음을 따뜻하게 감싸는 ${card.uprightMeaning}의 기운이 느껴져요.`
    ],
    '현재 상황': [
      `지금 당신의 삶은 ${card.uprightMeaning}의 물결 속에 있어요.`,
      `당신 주변을 맴도는 에너지가 새로운 가능성의 문을 열어주고 있습니다.`,
      `이 순간 당신의 마음을 따뜻하게 감싸는 ${card.uprightMeaning}의 기운이 느껴져요.`
    ],
    '내안상': [
      `${card.uprightMeaning}과 관련된 상황이 마치 안개처럼 당신의 앞길을 가리고 있지만, 이는 더 큰 깨달음을 위한 과정입니다.`,
      `어둠 속에서 빛을 찾는 여행자처럼, 지금의 시련이 당신을 더욱 강하게 만들어줄 거예요.`,
      `내면의 갈등과 저항이 새로운 성장의 기회를 알리고 있습니다.`
    ],
    '장애물': [
      `${card.uprightMeaning}과 관련된 상황이 마치 안개처럼 당신의 앞길을 가리고 있지만, 이는 더 큰 깨달음을 위한 과정입니다.`,
      `어둠 속에서 빛을 찾는 여행자처럼, 지금의 시련이 당신을 더욱 강하게 만들어줄 거예요.`,
      `경쟁과 갈등의 상황에서 올바른 방향을 찾기 위해 노력해야 합니다.`
    ],
    '원하는': [
      `지혜가 마치 나침반처럼 당신의 올바른 방향을 가리키고 있어요.`,
      `${card.uprightMeaning}의 에너지를 마음에 품고, 내면의 목소리에 귀 기울여보세요.`,
      `당신이 찾던 해답의 열쇠가 바로 여기에 있습니다.`
    ],
    '조언': [
      `지혜가 마치 나침반처럼 당신의 올바른 방향을 가리키고 있어요.`,
      `${card.uprightMeaning}의 에너지를 마음에 품고, 내면의 목소리에 귀 기울여보세요.`,
      `당신이 찾던 해답의 열쇠가 바로 여기에 있습니다.`
    ],
    '결말': [
      `승리, 성공, 인정, 자신감의 시간이 다가오고 있어요.`,
      `마치 새벽이 밤을 밀어내듯, ${card.uprightMeaning}이 가져다줄 변화가 당신의 삶을 환하게 비출 것입니다.`,
      `앞으로 펼쳐질 미래에 ${card.uprightMeaning}라는 아름다운 선물이 준비되어 있습니다.`
    ],
    '미래': [
      `승리, 성공, 인정, 자신감의 시간이 다가오고 있어요.`,
      `마치 새벽이 밤을 밀어내듯, ${card.uprightMeaning}이 가져다줄 변화가 당신의 삶을 환하게 비출 것입니다.`,
      `앞으로 펼쳐질 미래에 ${card.uprightMeaning}라는 아름다운 선물이 준비되어 있습니다.`
    ],
    '미래 결과': [
      `승리, 성공, 인정, 자신감의 시간이 다가오고 있어요.`,
      `마치 새벽이 밤을 밀어내듯, ${card.uprightMeaning}이 가져다줄 변화가 당신의 삶을 환하게 비출 것입니다.`,
      `앞으로 펼쳐질 미래에 ${card.uprightMeaning}라는 아름다운 선물이 준비되어 있습니다.`
    ]
  };
  
  const descriptions = metaphors[position] || metaphors['현재 상황'];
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
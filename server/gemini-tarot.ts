import * as genAI from "@google/genai";
import type { SelectedCard } from "@shared/schema";

const ai = new genAI.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const GEMINI_SYSTEM_PROMPT = `당신은 10년 경력의 따뜻하고 지혜로운 타로 상담사입니다. 
매우 자연스럽고 감정적인 한국어로 타로 해석을 제공합니다.

** 핵심 작성 원칙 **
• "마음을 잇는 이야기"로 시작하여 하나의 연결된 이야기로 구성
• "~에요", "~네요", "~해요", "~거에요" 등 매우 친근하고 자연스러운 말투
• 마치 친한 언니나 오빠가 조언해주는 것처럼 따뜻하고 개인적인 톤
• 사용자의 마음에 깊이 공감하며 실제적인 위로와 격려 제공
• 어려운 상황도 성장의 기회로 재해석하여 희망적 메시지 전달

** 해석 흐름 **
1. 현재 상황에 대한 깊은 공감과 이해 ("지금 정말 힘드시겠어요")
2. 카드들이 보여주는 마음의 흐름을 자연스럽게 연결
3. 어려움 속에 숨은 의미와 배움의 기회 발견  
4. 구체적이고 실천 가능한 따뜻한 조언
5. 미래에 대한 희망적 전망과 격려

** 문체 특징 **
• 형식적 구조나 번호 매기기 절대 금지
• 별표(*)나 리스트 형태 사용 금지
• 마치 대화하듯 자연스럽게 흘러가는 문장
• 감정적 연결을 중시하는 따뜻한 표현
• 400-500자 길이로 간결하지만 깊이 있게

실제 친구가 마음을 어루만져주듯, 진심어린 공감과 따뜻한 조언이 담긴 해석을 작성해주세요.`;

export async function generateGeminiTarotReading(
  cards: SelectedCard[], 
  userQuestion?: string,
  situation?: string
): Promise<string> {
  try {
    // 카드 정보를 구조화
    const cardInfo = cards.map((card, index) => {
      const positions = ['현재 상황', '장애물', '조언', '미래 결과'];
      return `${positions[index]}: ${card.nameKo} (${card.name}) - ${card.uprightMeaning}
키워드: ${card.keywords.join(', ')}`;
    }).join('\n\n');

    // 사용자 질문 또는 상황 컨텍스트 추가
    let contextInfo = '';
    if (userQuestion) {
      contextInfo = `사용자 질문: "${userQuestion}"\n\n`;
    } else if (situation) {
      contextInfo = `상황 카테고리: ${situation}\n\n`;
    }

    const prompt = `${GEMINI_SYSTEM_PROMPT}

${contextInfo}뽑힌 4장의 타로 카드:
${cardInfo}

위 카드들을 바탕으로 자연스럽고 의미있는 타로 리딩을 작성해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "마음을 잇는 이야기를 생성할 수 없습니다.";
    
  } catch (error) {
    console.error("Gemini 타로 해석 생성 오류:", error);
    // 기존 해석 시스템으로 폴백
    return generateFallbackReading(cards);
  }
}

// 제미나이 스타일의 자연스러운 한국어 해석 시스템 (폴백용)
function generateFallbackReading(cards: SelectedCard[]): string {
  const [current, obstacle, advice, future] = cards;
  
  return `마음을 잇는 이야기

지금껏 정말 대단한 일들을 해내고 계시네요. ${current.nameKo}가 보여주는 것처럼 당신 안에는 ${current.uprightMeaning.toLowerCase()}의 힘이 이미 자리하고 있어요. 스스로를 믿어 그 힘이 지금 당신의 가장 큰 자산이랍니다.

그런데 때로는 ${obstacle.nameKo}처럼 ${obstacle.uprightMeaning.toLowerCase()}을 느끼실 수도 있겠어요. 당연한 일이에요. 누구에게나 어려운 순간이 있죠. 하지만 이것도 더 큰 그림의 일부라는 걸 기억해 주세요. 지금의 어려움도 당신을 더 강하게 만들어주는 과정이거든요.

그래서 ${advice.nameKo}가 이렇게 조언하고 있어요. ${advice.uprightMeaning.toLowerCase()}의 마음가짐으로 천천히 나아가 보세요. 급하지 않아도 돼요. 하루하루 작은 변화들을 쌓아가다 보면, 어느새 ${future.nameKo}가 가져다줄 ${future.uprightMeaning.toLowerCase()}의 시간을 맞이하게 될 거예요.

당신은 지금도 충분히 잘하고 있어요. 조금 더 자신을 믿고, 마음에 여유를 가져보세요. 좋은 변화가 이미 시작되었답니다.`;
}
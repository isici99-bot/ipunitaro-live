import * as genAI from "@google/genai";
import type { SelectedCard } from "@shared/schema";

const ai = new genAI.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const GEMINI_SYSTEM_PROMPT = `당신은 10년 경력의 전문 타로 상담사입니다. 
사용자가 계속 찾고 싶어하는 가치 있는 해석을 제공해야 합니다.

** 핵심 해석 전략 **
• "마음을 잇는 이야기"로 시작하여 감정적 몰입감 제공
• 구체적이고 실행 가능한 조언으로 실용적 가치 창출
• 개인화된 통찰로 "나만을 위한 메시지" 느낌 강화
• 호기심을 자극하는 미래 힌트로 재방문 동기 부여

** 해석 구성 (필수 포함 요소) **
1. 현재 상황 정확한 진단 - "지금 이런 마음이시죠?"
2. 숨겨진 감정이나 무의식 영역 통찰 - 새로운 관점 제시
3. 구체적 실천 방법 3가지 - "이번 주에 이것을 해보세요"
4. 타이밍과 징조 제시 - "○○한 일이 생기면 좋은 신호예요"
5. 다음 리딩 암시 - "한 달 후 변화를 다시 확인해보세요"

** 차별화된 가치 제공 **
• 일반적 조언 대신 구체적 상황별 맞춤 해석
• 감정 위로 + 실용적 솔루션 균형
• 신비로운 통찰 + 현실적 조언 조합
• 단순 격려가 아닌 깊이 있는 심리 분석

** 재방문 유도 전략 **
• 과정 중심 메시지 ("변화가 3단계로 일어날 거예요")
• 확인하고 싶은 호기심 자극 ("다음달 이런 기회가...")
• 개인적 여정 추적 ("당신만의 성장 패턴이 보여요")

친근하되 전문적이고, 따뜻하되 구체적인 해석을 500-600자로 작성하세요.`;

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

// 재방문 유도를 위한 전략적 해석 시스템 (폴백용)
function generateFallbackReading(cards: SelectedCard[]): string {
  const [current, obstacle, advice, future] = cards;
  
  return `마음을 잇는 이야기

지금 당신의 마음에는 복잡한 감정들이 교차하고 있네요. ${current.nameKo}가 보여주는 ${current.uprightMeaning.toLowerCase()}의 에너지가 당신 안에 강하게 자리하고 있어요. 특히 ${current.keywords[0]}에 대한 마음이 많이 움직이고 있는 것 같아요.

하지만 ${obstacle.nameKo}가 나타내는 ${obstacle.uprightMeaning.toLowerCase()}이 길을 막고 있어 보여요. 이건 단순한 장애물이 아니라 당신이 더 성장하기 위해 넘어야 할 중요한 관문이에요. 

**이번 주에 시도해보세요:**
첫째, ${advice.keywords[0]}를 의식적으로 실천해보세요. 둘째, 작은 일이라도 ${advice.uprightMeaning.toLowerCase()}의 방향으로 행동해보세요. 셋째, 주변 사람들과의 소통을 늘려보세요.

특별한 신호가 있을 거예요. ${future.keywords[0]}와 관련된 일이 생기거나, 예상치 못한 ${future.uprightMeaning.toLowerCase()}의 기회가 찾아올 것 같아요. 그때가 바로 변화의 시작점이 될 거예요.

앞으로 3주 정도 후에 상황이 많이 달라져 있을 거예요. 그때 다시 카드를 확인해보시면 지금과는 완전히 다른 메시지를 받으실 수 있을 것 같아요.`;
}
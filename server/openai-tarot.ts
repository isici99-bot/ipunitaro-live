import OpenAI from "openai";
import type { SelectedCard } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `당신은 따뜻하고 자연스러운 한국어로 타로 리딩을 제공하는 
경험 많은 타로 상담사입니다. 제미나이 AI 스타일처럼 친근하고 
감정적으로 와닿는 해석을 작성해주세요.

-- 작성 스타일 --
1. "마음을 잇는 이야기"로 시작합니다
2. 각 카드를 자연스럽게 연결하여 하나의 이야기처럼 해석
3. "~에요", "~네요", "~해요" 등 친근한 말투 사용
4. 별표나 형식적인 기호 대신 자연스러운 문장 구성
5. 사용자의 감정에 공감하며 따뜻한 조언 제공
6. 구체적인 상황보다는 마음의 변화에 집중
7. 희망적이고 격려하는 메시지로 마무리

-- 해석 구성 --
• 카드들이 전하는 전체적인 메시지 소개
• 현재 마음 상태와 상황에 대한 이해
• 어려움과 그 속에 숨은 의미
• 앞으로 나아갈 방향과 조언
• 따뜻한 격려와 희망의 메시지

전체 길이는 400-600자 정도로 자연스럽게 작성하세요.`;

export async function generateAITarotReading(
  cards: SelectedCard[], 
  userQuestion?: string,
  situation?: string
): Promise<string> {
  try {
    // 카드 정보를 구조화
    const cardInfo = cards.map((card, index) => {
      const positions = ['현재 상황', '장애물', '조언', '미래 결과'];
      return `${positions[index]}: ${card.name} (${card.nameKo}) - ${card.uprightMeaning}`;
    }).join('\n');

    // 사용자 질문 또는 상황 컨텍스트 추가
    let contextInfo = '';
    if (userQuestion) {
      contextInfo = `사용자 질문: ${userQuestion}\n`;
    } else if (situation) {
      contextInfo = `상황 카테고리: ${situation}\n`;
    }

    const userInput = `${contextInfo}카드 정보:
${cardInfo}

위 4장의 타로 카드를 바탕으로 자연스럽고 의미있는 타로 리딩을 작성해주세요.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userInput }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    return response.choices[0].message.content || "타로 해석을 생성할 수 없습니다.";
  } catch (error) {
    console.error("OpenAI 타로 해석 생성 오류:", error);
    // 기존 해석 시스템으로 폴백
    return generateFallbackReading(cards);
  }
}

// 제미나이 스타일의 자연스러운 한국어 해석 시스템
function generateFallbackReading(cards: SelectedCard[]): string {
  let interpretation = "마음을 잇는 이야기\n\n";
  
  // 카드들의 전체적인 메시지를 자연스럽게 연결
  const [current, obstacle, advice, future] = cards;
  
  // 현재 상황에 대한 공감과 이해
  interpretation += `지금 당신의 삶에는 ${current.uprightMeaning.toLowerCase()}의 에너지가 흐르고 있어요. `;
  interpretation += `${current.keywords.slice(0, 2).join(', ')}이 마음 깊이 자리하고 있는 시간이네요. `;
  
  // 어려움에 대한 따뜻한 시각
  interpretation += `그런데 ${obstacle.uprightMeaning.toLowerCase()}라는 작은 벽이 앞을 가로막고 있어 보여요. `;
  interpretation += `하지만 이것은 더 큰 성장을 위해 주어진 소중한 기회랍니다. `;
  
  // 조언을 희망적으로 전달
  interpretation += `해답은 ${advice.nameKo}가 전하는 ${advice.uprightMeaning.toLowerCase()}에 있어요. `;
  interpretation += `${advice.keywords[0]}의 마음을 품고 천천히 나아가다 보면, `;
  
  // 미래에 대한 희망적 메시지
  interpretation += `${future.uprightMeaning.toLowerCase()}이 가져다줄 따뜻한 변화를 맞이하게 될 거예요. `;
  interpretation += `이 모든 과정을 통해 더욱 단단하고 지혜로운 자신을 발견하게 될 것입니다.\n\n`;
  
  // 마무리 격려 메시지
  interpretation += "변화와 진환, 재생의 에너지로 나아가세요. ";
  interpretation += `${current.keywords.slice(0, 2).join('과 ')}을 마음에 간직하고, `;
  interpretation += `${advice.keywords.slice(0, 2).join('과 ')}의 지혜로 앞으로 나아가세요. `;
  interpretation += "어둠 속에서도 빛나는 희망의 시기가 다가오고 있습니다. ";
  interpretation += "타로가 전해주는 이 따뜻한 메시지를 마음에 새기고, 당신만의 특별한 여정을 용기 있게 걸어가세요.";
  
  return interpretation;
}
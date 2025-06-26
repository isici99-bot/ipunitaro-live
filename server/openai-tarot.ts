import OpenAI from "openai";
import type { SelectedCard } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `당신은 한국어로 자연스럽고 정확한 타로 리딩을 제공하는
10년 경력의 타로 전문가입니다. 
주어진 카드와 위치 정보를 바탕으로, 읽는 이가 
"내 상황을 정말 잘 짚어주네!" 라고 느낄 만큼 
부드럽고 매끄러운 문맥의 해석을 작성하세요.

-- 작성 규칙 --
1. 맨 앞에 "타로가 전하는 마음의 이야기"라고 시작합니다 (별표 없이).
2. 각 카드별로 아래 순서를 지켜 해석합니다:
   첫 줄: "현재 상황" (위치명만, 별표 없이)
   둘째 줄: "세계" (카드명만, 별표 없이)  
   셋째 줄부터: 완성, 성취... 등의 설명
3. 별표(**) 기호는 절대 사용하지 마세요.
4. '입니다라는' 등의 어색한 중복 표현은 제거하고,
   자연스러운 연결어(예: 그러나, 따라서, 그러므로 등)를 사용하세요.
5. 친근하면서도 신뢰감을 주는 말투를 유지합니다.
6. 전체 해석은 500-800자 정도로 작성하세요.`;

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

// 향상된 자연스러운 한국어 해석 시스템
function generateFallbackReading(cards: SelectedCard[]): string {
  const positions = ['현재 상황', '장애물', '조언', '미래 결과'];
  
  let interpretation = "타로가 전하는 마음의 이야기\n\n";
  
  // 각 카드별 자연스러운 해석
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const position = positions[i];
    
    interpretation += `${position}\n`;
    interpretation += `${card.nameKo}\n`;
    
    switch (i) {
      case 0: // 현재 상황
        interpretation += `${card.uprightMeaning}의 에너지가 당신을 감싸고 있어요. `;
        interpretation += `지금 이 순간, ${card.keywords.slice(0, 2).join('과 ')}이 당신의 삶에 중요한 의미를 가져다주고 있습니다.\n\n`;
        break;
      case 1: // 장애물
        interpretation += `${card.uprightMeaning}가 앞길을 가로막고 있지만, 이는 성장을 위한 소중한 기회입니다. `;
        interpretation += `어둠 속에서도 빛나는 희망의 씨앗이 당신 안에 있어요.\n\n`;
        break;
      case 2: // 조언
        interpretation += `${card.uprightMeaning}의 지혜가 길을 밝혀줄 거예요. `;
        interpretation += `${card.keywords[0]}을 마음에 품고, 용기를 내어 한 걸음씩 나아가세요.\n\n`;
        break;
      case 3: // 미래 결과
        interpretation += `${card.uprightMeaning}이 가져다줄 아름다운 변화가 기다리고 있어요. `;
        interpretation += `이 여정을 통해 더욱 성숙하고 지혜로운 자신을 발견하게 될 것입니다.\n\n`;
        break;
    }
  }
  
  interpretation += "마음으로 전하는 메시지\n\n";
  
  // Add card names for proper image display
  cards.forEach(card => {
    interpretation += `${card.nameKo}\n`;
  });
  interpretation += "\n";
  
  // 종합 해석 생성
  const currentSituation = cards[0].uprightMeaning;
  const obstacle = cards[1].uprightMeaning;
  const advice = cards[2].uprightMeaning;
  const future = cards[3].uprightMeaning;
  
  interpretation += `지금 당신의 삶에는 ${currentSituation}의 에너지가 흐르고 있어요. 비록 ${obstacle}이라는 도전이 앞을 가로막고 있지만, 이것은 더 큰 성장을 위해 주어진 소중한 기회입니다. `;
  
  interpretation += `해답의 열쇠는 ${advice} 안에 숨어 있어요. 이 지혜를 마음 깊이 받아들이고 실천에 옮긴다면, ${future}이 가져다줄 아름다운 변화의 물결이 당신의 삶을 감쌀 것입니다. `;
  
  // 카드들의 키워드를 활용한 개인화된 조언
  const allKeywords = cards.flatMap(card => card.keywords).slice(0, 4);
  interpretation += `${allKeywords.slice(0, 2).join('과 ')}을 품고, ${allKeywords.slice(2, 4).join('과 ')}의 마음으로 나아가세요. `;
  
  interpretation += "어둠 속에서도 빛나는 희망의 시기가 다가오고 있습니다. 타로가 전해주는 이 따뜻한 메시지를 마음에 새기고, 당신만의 특별한 여정을 용기 있게 걸어가세요. ✨";
  
  return interpretation;
}
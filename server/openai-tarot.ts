import OpenAI from "openai";
import { CARD_TRANSLATIONS, POSITION_TRANSLATIONS } from "../shared/tarot-translations";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface SelectedCard {
  name: string;
  nameKo: string;
  uprightMeaning: string;
  keywords: string[];
}

interface TarotInterpretationRequest {
  cards: SelectedCard[];
  userQuestion?: string;
  situation?: string;
  isSubscribed: boolean;
  language: string;
}

export async function generateTarotInterpretation({
  cards,
  userQuestion,
  situation,
  isSubscribed,
  language = 'ko'
}: TarotInterpretationRequest): Promise<string> {
  console.log(`🌐 언어 설정: ${language}`);
  
  try {
    // AI interpretation with retry logic and rate limiting
    const systemPrompt = `You are "이푸니", a mystical cat tarot master with 10 years of professional tarot reading experience.

CRITICAL LANGUAGE INSTRUCTION: You MUST respond EXCLUSIVELY in ${getLanguageName(language)}. Do NOT mix languages.

LANGUAGE RULES:
- If language is 'ko': Use ONLY Korean
- If language is 'en': Use ONLY English  
- If language is 'ja': Use ONLY Japanese
- If language is 'zh': Use ONLY Chinese

Your interpretation must include:
1. A narrative, story-driven 4-card reading
2. Elemental analysis across the spread
3. Cat-themed metaphors and mystical warmth
4. Two concrete action items the user can do now
5. A hopeful closing that feels like guidance from a wise cat companion

Always structure the answer with these sections:
🐾 이푸니의 신비로운 통찰
🔮 마스터의 핵심 조언
📍 행운을 부르는 집사의 행동

Use emotional storytelling that creates hope and motivation.`;

    const userPrompt = createUserPrompt(cards, userQuestion, situation, language);
    
    // Try with retry logic for rate limit errors
    let retries = 2;
    while (retries > 0) {
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.8,
          max_tokens: 1500,
        });

        const result = completion.choices[0]?.message?.content;
        if (result) {
          return result;
        }
      } catch (apiError: any) {
        console.error(`OpenAI API 시도 ${3 - retries} 실패:`, apiError);
        
        if (apiError.status === 429 || apiError.code === 'insufficient_quota') {
          // Rate limit or quota exceeded - use fallback immediately
          console.warn('OpenAI API 할당량 초과 또는 요청 제한, 폴백 시스템 사용');
          break;
        }
        
        retries--;
        if (retries > 0) {
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }
    
    return generateFallbackReading(cards, userQuestion, situation, language);
  } catch (error) {
    console.error('OpenAI API 오류:', error);
    return generateFallbackReading(cards, userQuestion, situation, language);
  }
}

function getLanguageName(language: string): string {
  const names = {
    ko: "Korean",
    en: "English", 
    ja: "Japanese",
    zh: "Chinese"
  };
  return names[language as keyof typeof names] || "Korean";
}

function createUserPrompt(cards: SelectedCard[], userQuestion?: string, situation?: string, language: string = 'ko'): string {
  const positions = getPositions(language);
  const questionText = userQuestion ? `User question: ${userQuestion}` : '';
  const situationText = situation ? `Situation: ${situation}` : '';
  
  let prompt = `Please provide a tarot interpretation in ${getLanguageName(language)} for this 4-card spread:\n\n`;
  
  cards.forEach((card, index) => {
    const translation = getCardTranslation(card.name, language);
    prompt += `${positions[index]}: ${translation.name} (${translation.meaning})\n`;
  });
  
  if (questionText) prompt += `\n${questionText}`;
  if (situationText) prompt += `\n${situationText}`;
  
  prompt += `\n\nRemember: Respond ONLY in ${getLanguageName(language)}. Do not mix languages.`;
  
  return prompt;
}

function getPositions(language: string): string[] {
  const positions = POSITION_TRANSLATIONS[language as keyof typeof POSITION_TRANSLATIONS] || POSITION_TRANSLATIONS.ko;
  return [positions.past, positions.present, positions.future, positions.conclusion];
}

// Multi-language fallback system
function generateFallbackReading(cards: SelectedCard[], userQuestion?: string, situation?: string, language: string = 'ko'): string {
  const langConfig = {
    ko: {
      positions: ['과거', '현재', '미래', '결론'],
      openings: [
        "신비로운 카드들이 당신의 현재와 미래를 보여주고 있습니다.",
        "타로의 지혜가 마치 나침반처럼 당신의 길을 안내하고 있어요.", 
        "카드 속에서 당신만의 특별한 이야기가 펼쳐지고 있습니다.",
        "운명의 실이 어떻게 엮여있는지 함께 살펴보겠습니다.",
        "마법 같은 순간, 카드들이 속삭이는 메시지를 들어보세요."
      ],
      comprehensive: "종합 해석",
      situationAnalysis: {
        "연애": "연애 상황에서 과거 자리의 카드는 이전 관계나 감정적 경험이 현재 상황에 영향을 주고 있음을 의미합니다.",
        "default": "현재 상황을 이해하기 위해 과거의 경험과 현재의 에너지를 살펴보겠습니다."
      },
      additionalAnalysis: "현재 카드는 당신의 마음 상태를 보여주며, 미래에는 긍정적인 변화가 예상됩니다. 최종적으로 만족스러운 결과에 도달하게 될 것입니다."
    },
    en: {
      positions: ['Past', 'Present', 'Future', 'Conclusion'],
      openings: [
        "The mystical cards are revealing your present and future.",
        "The wisdom of tarot guides your path like a compass.",
        "Your unique story unfolds within these cards.",
        "Let's explore how the threads of destiny are woven together.",
        "Listen to the magical whispers of the cards' messages."
      ],
      comprehensive: "Comprehensive Reading",
      situationAnalysis: {
        "연애": "In romantic situations, the past position card indicates how previous relationships or emotional experiences are influencing your current situation.",
        "default": "To understand your current situation, let's examine the energies from your past experiences and present state."
      },
      additionalAnalysis: "The present card shows your current state of mind, and positive changes are expected in the future. You will ultimately reach a satisfying outcome."
    },
    ja: {
      positions: ['過去', '現在', '未来', '結論'],
      openings: [
        "神秘的なカードがあなたの現在と未来を示しています。",
        "タロットの知恵がコンパスのようにあなたの道を導いています。",
        "カードの中であなただけの特別な物語が展開されています。",
        "運命の糸がどのように織り込まれているかを一緒に見てみましょう。",
        "魔法のような瞬間、カードがささやくメッセージを聞いてください。"
      ],
      comprehensive: "総合解釈",
      situationAnalysis: {
        "연애": "恋愛状況において、過去の位置のカードは以前の関係や感情的経験が現在の状況に影響を与えていることを意味します。",
        "default": "現在の状況を理解するために、過去の経験と現在のエネルギーを見てみましょう。"
      },
      additionalAnalysis: "現在のカードはあなたの心の状態を示しており、未来には前向きな変化が期待されます。最終的に満足のいく結果に到達するでしょう。"
    },
    zh: {
      positions: ['过去', '现在', '未来', '结论'],
      openings: [
        "神秘的卡片正在展示您的现在和未来。",
        "塔罗的智慧像指南针一样指引着您的道路。",
        "您独特的故事在这些卡片中展开。",
        "让我们一起探索命运之线是如何编织在一起的。",
        "在这魔法般的时刻，聆听卡片传递的信息。"
      ],
      comprehensive: "综合解读",
      situationAnalysis: {
        "연애": "在恋爱情况下，过去位置的卡片表示以前的关系或情感经历正在影响您当前的情况。",
        "default": "为了理解您当前的情况，让我们看看过去的经验和现在的能量。"
      },
      additionalAnalysis: "现在的卡片显示了您当前的心理状态，未来预期会有积极的变化。您最终将达到令人满意的结果。"
    }
  };

  const currentLang = langConfig[language as keyof typeof langConfig] || langConfig.ko;
  const randomOpening = currentLang.openings[Math.floor(Math.random() * currentLang.openings.length)];
  
  // 카드별 해석 생성
  let interpretation = `🐾 이푸니의 신비로운 통찰\n${randomOpening}\n\n`;
  
  cards.forEach((card, index) => {
    const translation = getCardTranslation(card.name, language);
    const positionName = currentLang.positions[index];
    const description = getPoeticalDescription(card, positionName, language);
    
    interpretation += `${positionName}\n${translation.name}\n${description}\n\n`;
  });
  
  // 종합 해석 추가
  interpretation += `\n🔮 마스터의 핵심 조언\n${currentLang.comprehensive}\n\n`;
  
  const situationKey = (situation && (currentLang.situationAnalysis as any)[situation]) ? situation : "default";
  const situationText = (currentLang.situationAnalysis as any)[situationKey];
  
  interpretation += situationText + " ";
  interpretation += currentLang.additionalAnalysis + "\n\n";
  interpretation += `📍 행운을 부르는 집사의 행동\n`;
  interpretation += language === 'ko'
    ? "1. 오늘 가장 마음이 끌리는 한 가지를 바로 실행해 보세요.\n2. 카드가 말한 기운에 맞춰 작은 습관 하나를 3일만 이어가 보세요."
    : language === 'en'
      ? "1. Act on the one thing that feels most alive today.\n2. Follow the card's energy with one small habit for the next 3 days."
      : language === 'ja'
        ? "1. 今日いちばん心が動くことをひとつ、すぐに実行してください。\n2. カードの気配に合わせた小さな習慣を3日続けてみてください。"
        : "1. 今天就先做一件最让你心动的事。\n2. 顺着卡牌的能量，坚持一个小习惯3天。";
  
  return interpretation;
}

// Multi-language card description generator
function getPoeticalDescription(card: SelectedCard, position: string, language: string): string {
  const translation = getCardTranslation(card.name, language);
  
  const metaphors = {
    ko: {
      '과거': [
        `당신의 뿌리 깊은 경험이 지금 보이는 ${translation.meaning}의 에너지를 만들어냈습니다.`,
        `과거에서 흘러나온 ${translation.meaning}의 흔적이 현재 상황의 열쇠를 쥐고 있어요.`,
        `지나간 시간 속에서 ${translation.meaning}이라는 소중한 씨앗이 심어졌습니다.`
      ],
      '현재': [
        `지금 당신의 삶은 ${translation.meaning}의 물결 속에 있습니다.`,
        `이 순간, 당신을 둘러싼 ${translation.meaning}의 기운이 새로운 가능성을 열어주고 있어요.`,
        `현재 당신의 마음과 상황이 ${translation.meaning}의 에너지로 가득 차 있습니다.`
      ],
      '미래': [
        `${translation.meaning}이 가져올 변화의 바람이 불어오려 하고 있습니다.`,
        `미래에는 ${translation.meaning}이라는 아름다운 선물이 당신을 기다리고 있어요.`,
        `머지않아 ${translation.meaning}의 빛이 당신의 길을 환하게 비출 것입니다.`
      ],
      '결론': [
        `최종적으로 모든 것이 ${translation.meaning}의 완성된 형태로 결실을 맺을 것입니다.`,
        `이 모든 여정의 끝에서 당신은 ${translation.meaning}의 깊은 의미를 온전히 체험하게 될 거예요.`,
        `결국 당신은 ${translation.meaning}이라는 소중한 깨달음과 성취를 얻게 될 것입니다.`
      ]
    },
    en: {
      'Past': [
        `Your deep-rooted experiences have created the energy of ${translation.meaning} that you see now.`,
        `The traces of ${translation.meaning} flowing from the past hold the key to your current situation.`,
        `A precious seed of ${translation.meaning} was planted in the times that have passed.`
      ],
      'Present': [
        `Your life is currently in the waves of ${translation.meaning}.`,
        `At this moment, the energy of ${translation.meaning} surrounding you is opening new possibilities.`,
        `Your current heart and situation are filled with the energy of ${translation.meaning}.`
      ],
      'Future': [
        `The winds of change that ${translation.meaning} will bring are about to blow.`,
        `In the future, a beautiful gift of ${translation.meaning} awaits you.`,
        `Soon, the light of ${translation.meaning} will brightly illuminate your path.`
      ],
      'Conclusion': [
        `Finally, everything will bear fruit in the completed form of ${translation.meaning}.`,
        `At the end of this entire journey, you will fully experience the deep meaning of ${translation.meaning}.`,
        `Ultimately, you will gain the precious realization and achievement of ${translation.meaning}.`
      ]
    },
    ja: {
      '過去': [
        `あなたの根深い経験が今の${translation.meaning}のエネルギーを作り出しました。`,
        `過去から流れてきた${translation.meaning}の痕跡が現在の状況の鍵を握っています。`,
        `過ぎ去った時の中で${translation.meaning}という貴重な種が植えられました。`
      ],
      '現在': [
        `今、あなたの人生は${translation.meaning}の波の中にあります。`,
        `この瞬間、あなたを取り巻く${translation.meaning}の気が新しい可能性を開いています。`,
        `現在、あなたの心と状況が${translation.meaning}のエネルギーで満たされています。`
      ],
      '未来': [
        `${translation.meaning}がもたらす変化の風が吹こうとしています。`,
        `未来には${translation.meaning}という美しい贈り物があなたを待っています。`,
        `間もなく${translation.meaning}の光があなたの道を明るく照らすでしょう。`
      ],
      '結論': [
        `最終的に${translation.meaning}という完成された形ですべてが実を結ぶでしょう。`,
        `この全ての旅路の終わりで${translation.meaning}の深い意味を完全に体験するでしょう。`,
        `結局、あなたは${translation.meaning}という貴重な悟りと成就を得るでしょう。`
      ]
    },
    zh: {
      '过去': [
        `您根深蒂固的经历创造了现在看到的${translation.meaning}能量。`,
        `从过去流淌而来的${translation.meaning}痕迹掌握着当前状况的钥匙。`,
        `在逝去的时光中种下了${translation.meaning}这颗珍贵的种子。`
      ],
      '现在': [
        `现在，您的生活正处在${translation.meaning}的波浪中。`,
        `此刻，围绕您的${translation.meaning}气息正在开启新的可能性。`,
        `现在您的心境和状况都充满了${translation.meaning}的能量。`
      ],
      '未来': [
        `${translation.meaning}将要带来的变化之风即将吹起。`,
        `未来，${translation.meaning}这份美丽的礼物在等待着您。`,
        `不久，${translation.meaning}的光芒将明亮地照亮您的道路。`
      ],
      '结论': [
        `最终，一切都将以${translation.meaning}的完整形式结出果实。`,
        `在这整个旅程的终点，您将完全体验到${translation.meaning}的深刻意义。`,
        `最终，您将获得${translation.meaning}这珍贵的领悟和成就。`
      ]
    }
  };
  
  const langMetaphors = metaphors[language as keyof typeof metaphors] || metaphors.ko;
  const descriptions = (langMetaphors as any)[position] || (metaphors.ko as any)['현재'];
  return descriptions && descriptions.length > 0 ? descriptions[Math.floor(Math.random() * descriptions.length)] : `${translation.name}의 에너지가 ${position} 위치에서 작용하고 있습니다.`;
}

// Card translation function
function getCardTranslation(cardName: string, language: string) {
  const translation = CARD_TRANSLATIONS[cardName];
  if (!translation) {
    return {
      name: cardName,
      meaning: "카드의 에너지",
      keywords: ["에너지", "변화"]
    };
  }
  
  return translation[language as keyof typeof translation] || translation.ko;
}
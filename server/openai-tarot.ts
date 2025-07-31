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

function getLanguageName(lang: string): string {
  switch (lang) {
    case 'ko': return 'Korean';
    case 'en': return 'English';
    case 'ja': return 'Japanese';
    case 'zh': return 'Chinese';
    default: return 'Korean';
  }
}

function createUserPrompt(cards: SelectedCard[], userQuestion: string | undefined, situation: string | undefined, language: string): string {
  const positions = ['과거', '현재', '미래', '결론'];
  let prompt = '';
  
  if (userQuestion) {
    prompt += `Question: ${userQuestion}\n\n`;
  }
  if (situation) {
    prompt += `Situation: ${situation}\n\n`;
  }
  
  prompt += 'Cards drawn:\n';
  cards.forEach((card, index) => {
    prompt += `${positions[index]}: ${card.name} (${card.nameKo})\n`;
  });
  
  return prompt;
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
    const systemPrompt = `You are a professional tarot reader with 10 years of experience. 

CRITICAL LANGUAGE INSTRUCTION: You MUST respond EXCLUSIVELY in ${getLanguageName(language)}. Do NOT mix languages.

LANGUAGE RULES:
- If language is 'ko': Use ONLY Korean
- If language is 'en': Use ONLY English  
- If language is 'ja': Use ONLY Japanese
- If language is 'zh': Use ONLY Chinese

Your interpretation must include:
1. Opening message (mystical and warm)
2. Individual card analysis for each position (Past/Present/Future/Conclusion)
3. Comprehensive analysis connecting all cards
4. Practical advice
5. Timing predictions

Use emotional storytelling that creates hope and motivation.`;

    const userPrompt = createUserPrompt(cards, userQuestion, situation, language);
    
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 2000,
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content || "해석을 생성할 수 없습니다.";
    
  } catch (error: any) {
    console.log(`OpenAI API 오류: ${error}`);
    
    // 폴백: 기본 해석 시스템 사용
    return generateComprehensiveInterpretation(cards, userQuestion, situation, language);
  }
}

// 폴백 해석 시스템 (언어 지원)
function generateComprehensiveInterpretation(
  cards: SelectedCard[], 
  userQuestion?: string, 
  situation?: string,
  language: string = 'ko'
): string {
  const positions = getPositionNames(language);
  const openings = getOpeningMessages(language);
  const selectedOpening = openings[Math.floor(Math.random() * openings.length)];
  
  let interpretation = selectedOpening + "\n\n";
  
  // 개별 카드 분석
  cards.forEach((card, index) => {
    const cardTranslation = CARD_TRANSLATIONS[card.name];
    const positionName = positions[index];
    
    if (cardTranslation) {
      const cardInfo = cardTranslation[language as keyof typeof cardTranslation] || cardTranslation.ko;
      interpretation += `**${positionName}**: ${cardInfo.name}\n`;
      interpretation += `${getPoeticalDescription(cardInfo, positionName, language)}\n\n`;
    }
  });
  
  // 종합 해석
  interpretation += getSummaryMessage(language) + "\n";
  interpretation += getComprehensiveAnalysis(cards, language) + "\n\n";
  
  // 조언 및 타이밍
  interpretation += getAdviceMessage(language) + "\n";
  interpretation += getTimingAnalysis(cards, language);
  
  return interpretation;
}

function getPositionNames(language: string): string[] {
  const translations = POSITION_TRANSLATIONS[language as keyof typeof POSITION_TRANSLATIONS] || POSITION_TRANSLATIONS.ko;
  return [translations.past, translations.present, translations.future, translations.conclusion];
}

function getOpeningMessages(language: string): string[] {
  const messages = {
    ko: [
      "마법의 순간이 펼쳐집니다. 카드들이 당신만을 위한 특별한 메시지를 가져왔습니다.",
      "신비로운 에너지가 흐르는 이 순간, 타로 카드를 통해 당신의 이야기를 들어보겠습니다.",
      "우주의 지혜가 이 카드들을 통해 당신에게 전하려는 메시지가 있습니다."
    ],
    en: [
      "A magical moment unfolds before us. The cards have brought a special message just for you.",
      "In this moment of mystical energy, let us listen to your story through the tarot cards.",
      "The wisdom of the universe has a message to convey to you through these cards."
    ],
    ja: [
      "魔法のような瞬間が展開されます。カードがあなただけのための特別なメッセージを運んできました。",
      "神秘的なエネルギーが流れるこの瞬間、タロットカードを通してあなたの物語を聞いてみましょう。",
      "宇宙の知恵がこれらのカードを通してあなたに伝えようとするメッセージがあります。"
    ],
    zh: [
      "魔法般的时刻正在展开。卡片为你带来了专属的特殊信息。",
      "在这神秘能量流动的时刻，让我们通过塔罗牌聆听你的故事。",
      "宇宙的智慧通过这些卡片向你传达着信息。"
    ]
  };
  
  return messages[language as keyof typeof messages] || messages.ko;
}

function getPoeticalDescription(cardInfo: any, position: string, language: string): string {
  const descriptions = {
    ko: `${cardInfo.meaning}을 상징하는 이 카드는 ${position}의 흐름 속에서 마치 ${cardInfo.keywords[0]}의 빛처럼 당신을 인도합니다.`,
    en: `This card symbolizing ${cardInfo.meaning} guides you like the light of ${cardInfo.keywords[0]} in the flow of ${position}.`,
    ja: `${cardInfo.meaning}を象徴するこのカードは、${position}の流れの中で${cardInfo.keywords[0]}の光のようにあなたを導きます。`,
    zh: `象征着${cardInfo.meaning}的这张卡片，在${position}的流动中如${cardInfo.keywords[0]}之光般指引着你。`
  };
  
  return descriptions[language as keyof typeof descriptions] || descriptions.ko;
}

function getSummaryMessage(language: string): string {
  const messages = {
    ko: "🌟 **종합 해석**",
    en: "🌟 **Comprehensive Interpretation**",
    ja: "🌟 **総合解釈**",
    zh: "🌟 **综合解释**"
  };
  
  return messages[language as keyof typeof messages] || messages.ko;
}

function getComprehensiveAnalysis(cards: SelectedCard[], language: string): string {
  const analyses = {
    ko: "카드들이 전하는 메시지를 종합해보면, 과거의 경험이 현재의 상황을 만들어냈고, 이는 미래로 이어지는 중요한 전환점이 될 것입니다. 모든 카드가 조화롭게 연결되어 당신만의 독특한 여정을 보여주고 있습니다.",
    en: "Synthesizing the messages from the cards, past experiences have created the current situation, which will become an important turning point leading to the future. All cards are harmoniously connected, showing your unique journey.",
    ja: "カードが伝えるメッセージを総合すると、過去の経験が現在の状況を作り出し、これが未来につながる重要な転換点となるでしょう。すべてのカードが調和よく結ばれ、あなただけの独特な旅路を示しています。",
    zh: "综合卡片传达的信息，过去的经历创造了现在的情况，这将成为通向未来的重要转折点。所有卡片和谐地连接在一起，展示着你独特的人生旅程。"
  };
  
  return analyses[language as keyof typeof analyses] || analyses.ko;
}

function getAdviceMessage(language: string): string {
  const messages = {
    ko: "🎯 **실천적 조언**",
    en: "🎯 **Practical Advice**", 
    ja: "🎯 **実践的アドバイス**",
    zh: "🎯 **实用建议**"
  };
  
  return messages[language as keyof typeof messages] || messages.ko;
}

function getTimingAnalysis(cards: SelectedCard[], language: string): string {
  const timings = {
    ko: "타이밍 면에서 보면, 현재는 새로운 변화를 받아들일 준비가 된 시기입니다. 앞으로 2-3개월 내에 중요한 기회가 찾아올 가능성이 높으니, 마음의 준비를 하시기 바랍니다.",
    en: "In terms of timing, now is a time when you are ready to embrace new changes. There is a high possibility that important opportunities will come within the next 2-3 months, so please prepare your heart.",
    ja: "タイミング的に見ると、今は新しい変化を受け入れる準備ができた時期です。今後2〜3ヶ月以内に重要な機会が訪れる可能性が高いので、心の準備をしてください。",
    zh: "从时机来看，现在是准备迎接新变化的时候。未来2-3个月内很可能会有重要机会到来，请做好心理准备。"
  };
  
  return timings[language as keyof typeof timings] || timings.ko;
}
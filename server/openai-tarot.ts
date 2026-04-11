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

Always structure the answer with these sections and use this style:
🐾 이푸니의 신비로운 통찰: "한 줄 제목"
[흐름 분석: 원소의 이동]
story-driven interpretation with card names and vivid imagery

🔮 마스터의 핵심 조언
clear, practical insight in a confident mystical tone

📍 행운을 부르는 집사의 행동
two concrete action items, each on its own line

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
  const elementAnalysis = getElementAnalysis(cards, language);
  const title = getReadingTitle(cards, language);
  const spreadFlow = getSpreadFlow(cards, language);
  const conclusionImage = getConclusionImage(cards, language);
  
  // 카드별 해석 생성
  let interpretation = `🐾 이푸니의 신비로운 통찰: "${title}"\n${spreadFlow}\n${randomOpening}\n${elementAnalysis}\n\n`;
  
  cards.forEach((card, index) => {
    const translation = getCardTranslation(card.name, language);
    const positionName = currentLang.positions[index];
    const description = getPoeticalDescription(card, positionName, language);
    
    interpretation += `${positionName}\n${translation.name}\n${description}\n\n`;
  });
  
  // 종합 해석 추가
  interpretation += `\n🔮 마스터의 핵심 조언\n${currentLang.comprehensive}\n${buildMasterAdvice(language)}\n\n`;
  
  const situationKey = (situation && (currentLang.situationAnalysis as any)[situation]) ? situation : "default";
  const situationText = (currentLang.situationAnalysis as any)[situationKey];
  
  interpretation += situationText + " ";
  interpretation += currentLang.additionalAnalysis + "\n";
  interpretation += `${conclusionImage}\n\n`;
  interpretation += `📍 행운을 부르는 집사의 행동\n${getActionItems(language)}`;
  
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

function getElementAnalysis(cards: SelectedCard[], language: string): string {
  const counts = cards.reduce((acc, card) => {
    const suit = (card as any).suit || '';
    if (/cup/i.test(suit)) acc.water += 1;
    else if (/pentacle|coin/i.test(suit)) acc.earth += 1;
    else if (/sword/i.test(suit)) acc.air += 1;
    else if (/wand|staff/i.test(suit)) acc.fire += 1;
    else acc.spirit += 1;
    return acc;
  }, { fire: 0, water: 0, air: 0, earth: 0, spirit: 0 });

  const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'spirit';
  const texts = {
    ko: `원소 흐름: ${dominant === 'fire' ? '불의 기운이 강해요. 결단과 행동이 운을 엽니다.' : dominant === 'water' ? '물의 기운이 강해요. 감정과 직감이 핵심입니다.' : dominant === 'air' ? '바람의 기운이 강해요. 생각을 정리하면 길이 보입니다.' : dominant === 'earth' ? '땅의 기운이 강해요. 현실적인 한 걸음이 가장 중요합니다.' : '별의 기운이 강해요. 흐름을 믿고 조용히 따라가면 됩니다.'}`,
    en: `Elemental flow: ${dominant === 'fire' ? 'Fire is strong, so action and courage open the way.' : dominant === 'water' ? 'Water is strong, so emotion and intuition matter most.' : dominant === 'air' ? 'Air is strong, so clarity and perspective will help you.' : dominant === 'earth' ? 'Earth is strong, so practical steps matter most.' : 'Spirit is strong, so trust the quiet flow.'}`,
    ja: `エレメントの流れ: ${dominant === 'fire' ? '火の気が強く、決断と行動が道を開きます。' : dominant === 'water' ? '水の気が強く、感情と直感が鍵になります。' : dominant === 'air' ? '風の気が強く、考えを整理すると道が見えます。' : dominant === 'earth' ? '土の気が強く、現実的な一歩が大切です。' : '星の気が強く、静かな流れを信じるとよいでしょう。'}`,
    zh: `元素流动：${dominant === 'fire' ? '火元素很强，行动与勇气会打开道路。' : dominant === 'water' ? '水元素很强，情感与直觉最关键。' : dominant === 'air' ? '风元素很强，整理思路就能看见方向。' : dominant === 'earth' ? '土元素很强，现实的一步最重要。' : '灵性能量很强，相信安静的流向。'}`,
  };
  return texts[language as keyof typeof texts] || texts.ko;
}

function getReadingTitle(cards: SelectedCard[], language: string): string {
  const primary = cards[0];
  const secondary = cards[1];
  const tertiary = cards[2];
  const primaryText = getCardTranslation(primary.name, language).meaning;
  const secondaryText = getCardTranslation(secondary.name, language).meaning;
  const tertiaryText = getCardTranslation(tertiary.name, language).meaning;

  const titles = {
    ko: `"${primaryText}에서 시작해 ${secondaryText}를 지나 ${tertiaryText}로 향하는 길"`,
    en: `"From ${primaryText} through ${secondaryText} toward ${tertiaryText}"`,
    ja: `"${primaryText}から${secondaryText}を越えて${tertiaryText}へ向かう道"`,
    zh: `"从${primaryText}走向${secondaryText}再到${tertiaryText}的路"`,
  };
  return titles[language as keyof typeof titles] || titles.ko;
}

function getSpreadFlow(cards: SelectedCard[], language: string): string {
  const first = getCardTranslation(cards[0].name, language).name;
  const second = getCardTranslation(cards[1].name, language).name;
  const third = getCardTranslation(cards[2].name, language).name;
  const fourth = getCardTranslation(cards[3].name, language).name;

  const flows = {
    ko: `[흐름 분석: ${first} → ${second} → ${third} → ${fourth}]`,
    en: `[Flow analysis: ${first} → ${second} → ${third} → ${fourth}]`,
    ja: `[流れの分析: ${first} → ${second} → ${third} → ${fourth}]`,
    zh: `[流向分析: ${first} → ${second} → ${third} → ${fourth}]`,
  };
  return flows[language as keyof typeof flows] || flows.ko;
}

function getConclusionImage(cards: SelectedCard[], language: string): string {
  const last = getCardTranslation(cards[3].name, language).meaning;
  const endings = {
    ko: `[최종 결론: ${last} 속에 숨은 마지막 반짝임]`,
    en: `[Final conclusion: the last shimmer hidden in ${last}]`,
    ja: `[最終結論: ${last}の中に隠れた最後のきらめき]`,
    zh: `[最终结论：藏在${last}里的最后微光]`,
  };
  return endings[language as keyof typeof endings] || endings.ko;
}

function buildMasterAdvice(language: string): string {
  const advice = {
    ko: `지금은 감정보다 구조가 먼저입니다. 카드가 보여준 흐름을 따라가되, 마지막 결정은 아주 차갑게 한 번 더 확인하세요.`,
    en: `Structure comes before emotion now. Follow the spread's flow, but check the final decision one more time with a cool head.`,
    ja: `今は感情よりも構造が先です。カードの流れに乗りつつ、最後の判断はもう一度冷静に確認してください。`,
    zh: `现在结构比情绪更重要。顺着牌面的流动前进，但最后的决定要再冷静确认一次。`,
  };
  return advice[language as keyof typeof advice] || advice.ko;
}

function getActionItems(language: string): string {
  switch (language) {
    case "en":
      return "1. Write one fear and one hope on paper tonight.\n2. Take one small action within 24 hours that matches the strongest card message.";
    case "ja":
      return "1. 今夜、不安をひとつと希望をひとつ書き出してください。\n2. 24時間以内に、最も強いメッセージに合う小さな行動をひとつしてください。";
    case "zh":
      return "1. 今晚写下一个担心和一个希望。\n2. 在24小时内做一个和最强牌意一致的小行动。";
    default:
      return "1. 오늘 밤 걱정 하나와 기대 하나를 적어보세요.\n2. 24시간 안에 가장 강하게 느껴진 카드 메시지에 맞는 작은 행동을 하나 해보세요.";
  }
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
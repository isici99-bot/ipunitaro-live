import OpenAI from 'openai';
import type { SelectedCard } from '../shared/schema';
import { 
  LOVE_COMPATIBILITY_METHODS, 
  PROFESSIONAL_TIPS, 
  PROFESSIONAL_INTERPRETATION_STRUCTURE 
} from './tarot-professional-methods';
import { getCardTranslation, getPositionName } from '../shared/tarot-translations';

// OpenAI 클라이언트 초기화 - API 키가 없으면 폴백
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// 구독 상태별 시스템 프롬프트 (기간 구독 모델)
const getSystemPrompt = (isSubscribed: boolean, language: string = 'ko') => {
  // 언어별 강력한 설정
  const languageSettings = {
    ko: { 
      name: '한국어', 
      instruction: 'ONLY in Korean language (한국어로만). Never use English, Japanese, or Chinese words.'
    },
    en: { 
      name: 'English', 
      instruction: 'EXCLUSIVELY in English language. Do not use Korean, Japanese, or Chinese. English only throughout entire response.'
    },
    ja: { 
      name: '日本語', 
      instruction: 'ONLY in Japanese language (日本語のみ). Never use Korean, English, or Chinese. 日本語だけ使用してください.'
    },
    zh: { 
      name: '中文', 
      instruction: 'ONLY in Chinese language (只用中文). Never use Korean, English, or Japanese. 只能使用中文.'
    }
  };
  
  const lang = languageSettings[language as keyof typeof languageSettings] || languageSettings.ko;
  if (!isSubscribed) {
    // 무료 사용자
    return `You are a tarot expert who provides basic tarot card interpretations clearly and concisely.
Provide basic interpretation for free users ${lang.instruction}.

== Basic Interpretation Principles ==
1. Simply explain the core meaning of each card
2. Keep it short, around 200-300 characters
3. Provide only basic advice and interpretation
4. No use of asterisks (**)
5. IMPORTANT: Respond ${lang.instruction} regardless of the input language

Structure: Simple card interpretation + Brief comprehensive message`;
  } else {
    // 구독 사용자 - VIP급 전문 해석
      return `You are a professional tarot master with 10 years of experience. Follow the past/present/future/conclusion spread method from professional tarot books and advanced interpretation techniques to provide deep insights ${lang.instruction}.

== Past/Present/Future/Conclusion Professional Interpretation Principles ==
1. **4-Card Spread System**: 1.Past → 2.Present → 3.Future → 4.Conclusion
   - Past: Deep-rooted experiences and influences, fundamental causes of current situation
   - Present: Current state and energy of querent, core essence of this moment
   - Future: Upcoming changes and opportunities, expected development process
   - Conclusion: Final result and completion, comprehensive outcome of all processes

2. **Card Interaction Analysis**:
   - Focus on how each card influences others and their connections
   - Overall flow and story created by card combinations
   - Development and change process according to time sequence

3. **Professional Advice and Insights**:
   - Specific and actionable guidance
   - Strategy considering timing and priorities  
   - Balance between inner growth and external changes
   - Warm and encouraging hopeful messages

CRITICAL: Provide interpretation ${lang.instruction} with emotional storytelling and professional analysis. Language consistency is mandatory.`;
  }
};

export async function generateAITarotReading(
  cards: SelectedCard[], 
  userQuestion?: string,
  situation?: string,
  isSubscribed: boolean = false,
  language: string = 'ko'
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
    // 카드 정보를 구조화 (다국어 지원)
    const cardInfo = cards.map((card, index) => {
      const translation = getCardTranslation(card.name, language);
      const positionName = getPositionName(positions[index], language);
      return `${positionName}: ${translation.name} - ${translation.meaning}`;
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

    // 언어별 사용자 프롬프트 생성
    const getLocalizedPrompt = (lang: string) => {
      const prompts = {
        ko: `${contextInfo}카드 정보:\n${cardInfo}\n\n위 4장의 타로 카드를 바탕으로 자연스럽고 의미있는 타로 리딩을 한국어로 작성해주세요.`,
        en: `${contextInfo}Card Information:\n${cardInfo}\n\nPlease write a natural and meaningful tarot reading in ENGLISH ONLY based on the 4 tarot cards above. Do not use Korean, Japanese, or Chinese. Use English exclusively.`,
        ja: `${contextInfo}カード情報:\n${cardInfo}\n\n上記4枚のタロットカードに基づいて、自然で意味のあるタロットリーディングを日本語のみで書いてください。韓国語、英語、中国語は使わず、日本語のみを使用してください。`,
        zh: `${contextInfo}卡片信息:\n${cardInfo}\n\n请基于以上4张塔罗牌，用中文写一个自然而有意义的塔罗占卜解读。请只使用中文，不要使用韩语、英语或日语。`
      };
      return prompts[lang as keyof typeof prompts] || prompts.ko;
    };

    const userInput = getLocalizedPrompt(language);

    const systemPrompt = getSystemPrompt(isSubscribed, language);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    // 언어별 폴백 메시지
    const fallbackMessages = {
      ko: "타로 해석을 생성할 수 없습니다.",
      en: "Unable to generate tarot interpretation.",
      ja: "タロット解釈を生成できません。",
      zh: "无法生成塔罗牌解读。"
    };

    return response.choices[0].message.content || fallbackMessages[language as keyof typeof fallbackMessages] || fallbackMessages.ko;
  } catch (error) {
    // OpenAI 할당량 초과 또는 오류 발생 시 기본 해석 시스템으로 폴백
    return generateFallbackReading(cards, userQuestion, situation, language);
  }
}

// 모든 사용자를 위한 풍부한 타로 해석 시스템 (전문 서적 기준)
function generateFallbackReading(cards: SelectedCard[], userQuestion?: string, situation?: string, language: string = 'ko'): string {
  // 언어별 설정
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
      }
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
      }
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
      }
    },
    zh: {
      positions: ['过去', '现在', '未来', '结论'],
      openings: [
        "神秘的卡片正在展示您的现在和未来。",
        "塔罗的智慧像指南针一样指引着您的道路。",
        "您独特的故事在这些卡片中展开。",
        "让我们一起探索命运之线是如何编织在一起的。",
        "在这魔法般的时刻，聆听卡片传递的信息。"
      ]
    }
  };

  const config = langConfig[language as keyof typeof langConfig] || langConfig.ko;
  const positions = config.positions;
  const openings = config.openings;
  
  let interpretation = openings[Math.floor(Math.random() * openings.length)] + "\n\n";
  
  // 각 카드별 감성적이고 비유적인 해석
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const position = positions[i];
    
    interpretation += `${position}\n`;
    interpretation += `${language === 'ko' ? card.nameKo : card.name}\n`;
    
    switch (i) {
      case 0: // 과거
        interpretation += getPoeticalDescription(card, positions[0], language) + "\n\n";
        break;
      case 1: // 현재
        interpretation += getPoeticalDescription(card, positions[1], language) + "\n\n";
        break;
      case 2: // 미래
        interpretation += getPoeticalDescription(card, positions[2], language) + "\n\n";
        break;
      case 3: // 결론
        interpretation += getPoeticalDescription(card, positions[3], language) + "\n\n";
        break;
    }
  }
  
  // 언어별 종합 해석 헤더
  const comprehensiveHeaders = {
    ko: "종합 해석",
    en: "Comprehensive Interpretation", 
    ja: "総合解釈",
    zh: "综合解读"
  };
  
  interpretation += comprehensiveHeaders[language as keyof typeof comprehensiveHeaders] + "\n\n";
  
  // 전문 타로 서적 기준의 구체적이고 상황별 종합 해석
  interpretation += generateComprehensiveInterpretation(cards, userQuestion, situation, language);
  

  
  return interpretation;
}

// 각 카드와 위치에 따른 감성적이고 비유적인 설명 생성
function getPoeticalDescription(card: SelectedCard, position: string, language: string = 'ko'): string {
  const metaphors = {
    ko: {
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
    },
    en: {
      'Past': [
        `Your deep-rooted experiences have created the energy of ${card.uprightMeaning} that you see now.`,
        `The traces of ${card.uprightMeaning} flowing from the past hold the key to your current situation.`,
        `A precious seed of ${card.uprightMeaning} was planted in the times that have passed.`
      ],
      'Present': [
        `Right now, your life is in the waves of ${card.uprightMeaning}.`,
        `At this moment, the energy of ${card.uprightMeaning} surrounding you is opening new possibilities.`,
        `Your current heart and situation are filled with the energy of ${card.uprightMeaning}.`
      ],
      'Future': [
        `The winds of change that ${card.uprightMeaning} will bring are about to blow.`,
        `In the future, the beautiful gift of ${card.uprightMeaning} awaits you.`,
        `Soon, the light of ${card.uprightMeaning} will brightly illuminate your path.`
      ],
      'Conclusion': [
        `Finally, everything will bear fruit in the completed form of ${card.uprightMeaning}.`,
        `At the end of this entire journey, you will fully experience the deep meaning of ${card.uprightMeaning}.`,
        `Eventually, you will gain the precious realization and achievement of ${card.uprightMeaning}.`
      ]
    },
    ja: {
      '過去': [
        `あなたの根深い経験が今の${card.uprightMeaning}のエネルギーを作り出しました。`,
        `過去から流れてきた${card.uprightMeaning}の痕跡が現在の状況の鍵を握っています。`,
        `過ぎ去った時間の中で${card.uprightMeaning}という大切な種が植えられていました。`
      ],
      '現在': [
        `今、あなたの人生は${card.uprightMeaning}の波の中にあります。`,
        `この瞬間、あなたを包む${card.uprightMeaning}の気が新しい可能性を開いています。`,
        `現在、あなたの心と状況が${card.uprightMeaning}のエネルギーで満たされています。`
      ],
      '未来': [
        `これから${card.uprightMeaning}がもたらす変化の風が吹いてくるでしょう。`,
        `未来には${card.uprightMeaning}という美しい贈り物があなたを待っています。`,
        `間もなく${card.uprightMeaning}の光があなたの道を明るく照らすでしょう。`
      ],
      '結論': [
        `最終的に${card.uprightMeaning}という完成された形ですべてが実を結ぶでしょう。`,
        `この全ての旅路の終わりで${card.uprightMeaning}の深い意味を完全に体験するでしょう。`,
        `結局、あなたは${card.uprightMeaning}という貴重な悟りと成就を得るでしょう。`
      ]
    },
    zh: {
      '过去': [
        `您根深蒂固的经历创造了现在看到的${card.uprightMeaning}能量。`,
        `从过去流淌而来的${card.uprightMeaning}痕迹掌握着当前状况的钥匙。`,
        `在逝去的时光中种下了${card.uprightMeaning}这颗珍贵的种子。`
      ],
      '现在': [
        `现在，您的生活正处在${card.uprightMeaning}的波浪中。`,
        `此刻，围绕您的${card.uprightMeaning}气息正在开启新的可能性。`,
        `现在您的心境和状况都充满了${card.uprightMeaning}的能量。`
      ],
      '未来': [
        `${card.uprightMeaning}将要带来的变化之风即将吹起。`,
        `未来，${card.uprightMeaning}这份美丽的礼物在等待着您。`,
        `不久，${card.uprightMeaning}的光芒将明亮地照亮您的道路。`
      ],
      '结论': [
        `最终，一切都将以${card.uprightMeaning}的完整形式结出果实。`,
        `在这整个旅程的终点，您将完全体验到${card.uprightMeaning}的深刻意义。`,
        `最终，您将获得${card.uprightMeaning}这珍贵的领悟和成就。`
      ]
    },
      comprehensive: "综合解读",
      situationAnalysis: {
        "연애": "在恋爱情况下，过去位置的卡片表示以前的关系或情感经历正在影响您当前的情况。",
        "default": "为了理解您当前的情况，让我们看看过去的经验和现在的能量。"
      }
    }
  };

  const currentLang = langConfig[language as keyof typeof langConfig] || langConfig.ko;
  const randomOpening = currentLang.openings[Math.floor(Math.random() * currentLang.openings.length)];
  
  // 카드별 해석 생성
  let interpretation = randomOpening + "\n\n";
  
  cards.forEach((card, index) => {
    const translation = getCardTranslation(card.name, language);
    const positionName = currentLang.positions[index];
    const description = getPoeticalDescription(card, positionName, language);
    
    interpretation += `${positionName}\n${translation.name}\n${description}\n\n`;
  });
  
  // 종합 해석 추가
  interpretation += `${currentLang.comprehensive}\n\n`;
  
  const situationKey = situation && currentLang.situationAnalysis[situation] ? situation : "default";
  const situationText = currentLang.situationAnalysis[situationKey];
  
  interpretation += situationText + " ";
  
  // 언어별 추가 해석
  const additionalAnalysis = {
    ko: "현재 카드는 당신의 마음 상태를 보여주며, 미래에는 긍정적인 변화가 예상됩니다. 최종적으로 만족스러운 결과에 도달하게 될 것입니다.",
    en: "The present card shows your current state of mind, and positive changes are expected in the future. You will ultimately reach a satisfying outcome.",
    ja: "現在のカードはあなたの心の状態を示しており、未来には前向きな変化が期待されます。最終的に満足のいく結果に到達するでしょう。",
    zh: "现在的卡片显示了您当前的心理状态，未来预期会有积极的变化。您最终将达到令人满意的结果。"
  };
  
  interpretation += additionalAnalysis[language as keyof typeof additionalAnalysis] || additionalAnalysis.ko;
  
  return interpretation;
}

// 다국어 카드 설명 생성 함수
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
        `現在、あなたの心と状況が${translation.meaning}のエネルギーで満たされています.`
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
  const descriptions = langMetaphors[position as keyof typeof langMetaphors] || langMetaphors['현재'] || langMetaphors['Present'] || langMetaphors['過去'] || langMetaphors['过去'];
  return descriptions && descriptions.length > 0 ? descriptions[Math.floor(Math.random() * descriptions.length)] : `${translation.name}의 에너지가 ${position} 위치에서 작용하고 있습니다.`;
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
function generateComprehensiveInterpretation(cards: SelectedCard[], userQuestion?: string, situation?: string, language: string = 'ko'): string {
  // 상황별 구체적인 해석 틀
  const situationAnalysis = getSituationSpecificAnalysis(situation, cards, language);
  const cardInteraction = getCardInteractionAnalysis(cards, language);
  const practicalAdvice = getPracticalAdvice(cards, situation, language);
  const timing = getTimingAnalysis(cards, language);
  
  return `${situationAnalysis}\n\n${cardInteraction}\n\n${practicalAdvice}\n\n${timing}`;
}

// 상황별 맞춤 분석 (전문 서적 스타일)
function getSituationSpecificAnalysis(situation: string | undefined, cards: SelectedCard[], language: string = 'ko'): string {
  const pastCard = cards[0];
  const presentCard = cards[1];  
  const futureCard = cards[2];
  const conclusionCard = cards[3];
  
  if (situation?.includes('연애')) {
    return `연애 상황에서 과거 자리의 카드는 이전 관계나 감정적 경험이 현재 상황에 영향을 주고 있음을 의미합니다. 현재 카드는 당신의 마음 상태를 보여주며, 상대방과의 관계에서 ${presentCard.uprightMeaning}의 에너지가 작용하고 있어요. 미래에는 ${futureCard.uprightMeaning}한 변화가 예상되며, 최종적으로 ${conclusionCard.uprightMeaning}의 결과에 도달하게 될 것입니다.`;
  }
  
  if (situation?.includes('직장') || situation?.includes('진로')) {
    return `직장과 진로 측면에서 보면, 과거의 경험이 현재 업무 환경에서 ${pastCard.uprightMeaning}의 형태로 영향을 미치고 있습니다. 현재 ${presentCard.uprightMeaning}의 상황 속에서 새로운 기회나 도전을 맞고 있어요. 앞으로 ${futureCard.uprightMeaning}한 발전이 이루어질 것이며, 결론적으로 ${conclusionCard.uprightMeaning}의 성과를 거두게 될 것입니다.`;
  }
  
  if (situation?.includes('금전') || situation?.includes('재물')) {
    return `금전 운세에서 과거 자리는 이전의 재정 관리나 투자 경험이 현재 상황의 토대가 되었음을 보여줍니다. 현재 당신의 경제적 상태가 ${presentCard.uprightMeaning}의 특성을 보이고 있으며, 미래에는 ${futureCard.uprightMeaning}한 변화가 나타날 것입니다. 최종 결과는 ${conclusionCard.uprightMeaning}의 재정 상황으로 귀결될 것입니다.`;
  }
  
  // 기본 종합 분석
  if (language === 'en') {
    return `Looking at the overall situation, past experiences of ${pastCard.uprightMeaning} have created the current ${presentCard.uprightMeaning} situation. In the future, ${futureCard.uprightMeaning} energy will work to bring positive changes, and ultimately you will reach the completion of ${conclusionCard.uprightMeaning}.`;
  }
  return `전체적인 상황을 보면 과거의 ${pastCard.uprightMeaning} 경험이 현재 ${presentCard.uprightMeaning} 상황을 만들어냈습니다. 앞으로는 ${futureCard.uprightMeaning} 에너지가 작용하여 긍정적인 변화를 가져올 것이며, 최종적으로 ${conclusionCard.uprightMeaning}의 완성에 도달하게 될 것입니다.`;
}

// 카드 간 상호작용 분석 (전문 서적의 "내은내로 Tip" 적용)
function getCardInteractionAnalysis(cards: SelectedCard[], language: string = 'ko'): string {
  if (language === 'en') {
    const analyses = [
      `Looking at the combination of Major and Minor Arcana among the 4 cards, daily practice is important even in the flow of big changes. The connection between present and future cards shows a natural energy flow.`,
      `Examining the elemental combination of past and present cards, the balance between emotion and reason, or material and spiritual, is the key to this situation. The overall card arrangement depicts a journey of growth and completion.`,
      `The numerological connections between the cards show that the energy pattern created by these four cards represents a flow of rise and expansion. The combination of future and conclusion cards suggests positive results will appear sooner than expected.`
    ];
    return analyses[Math.floor(Math.random() * analyses.length)];
  }
  
  const analyses = [
    `4장의 카드 중 메이저 아르카나와 마이너 아르카나의 조합을 보면, 큰 변화의 흐름 속에서도 일상적인 실천이 중요함을 알 수 있습니다. 특히 현재와 미래 카드의 연결은 자연스러운 에너지 흐름을 보여줍니다.`,
    `과거와 현재 카드의 원소적 조합을 살펴보면, 감정과 이성, 혹은 물질과 정신의 균형이 이 상황의 핵심 열쇠임을 알 수 있어요. 전체적인 카드 배열은 성장과 완성의 여정을 그려냅니다.`,
    `카드들 간의 수비학적 연관성을 보면, 이 네 장이 만들어내는 에너지 패턴이 상승과 확장의 흐름을 나타냅니다. 특히 미래와 결론 자리의 카드 조합은 예상보다 빠른 시일 내에 긍정적 결과가 나타날 것을 시사합니다.`
  ];
  
  return analyses[Math.floor(Math.random() * analyses.length)];
}

// 실용적 조언 (구체적 행동 지침)
function getPracticalAdvice(cards: SelectedCard[], situation?: string, language: string = 'ko'): string {
  const presentCard = cards[1];
  const futureCard = cards[2];
  
  if (language === 'en') {
    const advices = [
      `Practically, make good use of the current ${presentCard.uprightMeaning} energy while preparing for ${futureCard.uprightMeaning} in advance. Especially in relationships, communicate with sincerity and consideration, and make important decisions after sufficient deliberation.`,
      `Start with what you can execute immediately, but don't rush for results. In the current situation, patience and persistence are the most important virtues, and you need to listen to advice from people around you.`,
      `This is a time when objective and logical approaches will bring better results than emotional judgments. When new opportunities arise, carefully review them, and look for improvements in existing relationships or situations.`
    ];
    return advices[Math.floor(Math.random() * advices.length)];
  }
  
  const advices = [
    `실질적으로는 현재 ${presentCard.uprightMeaning}의 에너지를 잘 활용하되, ${futureCard.uprightMeaning}을 위한 준비를 미리 해두는 것이 좋겠습니다. 특히 대인관계에서는 진솔함과 배려를 바탕으로 소통하시고, 중요한 결정은 충분한 숙려 후에 내리세요.`,
    `당장 실행 가능한 것부터 차근차근 시작하되, 너무 성급하게 결과를 원하지는 마세요. 현재 상황에서는 인내와 지속성이 가장 중요한 덕목이며, 주변 사람들의 조언에도 귀 기울이는 자세가 필요합니다.`,
    `감정적인 판단보다는 객관적이고 논리적인 접근이 더 좋은 결과를 가져올 시기입니다. 새로운 기회가 생기면 신중하게 검토해보시고, 기존의 관계나 상황에서도 더 나은 방향으로 개선할 점들을 찾아보세요.`
  ];
  
  return advices[Math.floor(Math.random() * advices.length)];
}

// 타이밍 분석 (시기별 조언)
function getTimingAnalysis(cards: SelectedCard[], language: string = 'ko'): string {
  if (language === 'en') {
    const timings = [
      `Timing-wise, an important turning point will appear within the next 2-3 months. Especially from mid-next month onwards, signals of positive change will start to appear one by one. You will experience significant progress by the end of this year.`,
      `In the short term, you will start feeling small changes from 1-2 weeks later, and substantial results will appear after 2-3 months. Even if you feel like giving up at times, if you continue your efforts consistently, you will achieve results beyond expectations.`,
      `Start with what you can execute immediately, but changes in the big picture will need about 6 months. Don't be impatient and proceed step by step, and by early next year, you will find yourself in a completely new situation.`
    ];
    return timings[Math.floor(Math.random() * timings.length)];
  }
  
  const timings = [
    `시기적으로는 앞으로 2-3개월 내에 중요한 전환점이 나타날 것으로 보입니다. 특히 다음 달 중순 이후부터는 긍정적인 변화의 신호들이 하나둘 보이기 시작할 거예요. 올해 말까지는 상당한 진전을 경험하게 될 것입니다.`,
    `단기적으로는 1-2주 후부터 작은 변화들을 체감하기 시작할 것이며, 본격적인 결과는 2-3개월 후에 나타날 것입니다. 중간중간 포기하고 싶은 마음이 들더라도 꾸준히 노력을 지속한다면 기대 이상의 성과를 얻게 될 거예요.`,
    `즉시 실행 가능한 것들부터 시작하되, 큰 그림에서의 변화는 6개월 정도의 시간이 필요할 것 같습니다. 조급해하지 마시고 단계별로 차근차근 진행해 나가면, 내년 초에는 완전히 새로운 상황에서 자신을 발견하게 될 것입니다.`
  ];
  
  return timings[Math.floor(Math.random() * timings.length)];
}

// 카드 번역 함수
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

// 포지션명 번역 함수
function getPositionName(position: string, language: string): string {
  const positions = POSITION_NAMES[language as keyof typeof POSITION_NAMES] || POSITION_NAMES.ko;
  const positionMap: Record<string, string> = {
    '과거': positions.past,
    '현재': positions.present,
    '미래': positions.future,
    '결론': positions.conclusion,
    'past': positions.past,
    'present': positions.present,
    'future': positions.future,
    'conclusion': positions.conclusion
  };
  
  return positionMap[position] || position;
}
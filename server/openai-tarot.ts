import OpenAI from "openai";
import { CARD_TRANSLATIONS, POSITION_TRANSLATIONS } from "../shared/tarot-translations";

// OPENAI_API_KEY가 없는 환경에서도 앱 자체는 정상적으로 시작해야 합니다.
// 키가 없을 때는 아래 generateTarotInterpretation에서 기본 해석을 사용합니다.
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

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
  requireAI?: boolean;
}

export async function generateTarotInterpretation({
  cards,
  userQuestion,
  situation,
  isSubscribed,
  language = 'ko',
  requireAI = false
}: TarotInterpretationRequest): Promise<string> {
  console.log(`🌐 언어 설정: ${language}`);
  
  try {
    // AI interpretation with retry logic and rate limiting
    const systemPrompt = `You are "이푸니", a professional tarot reader with 10 years of experience.

CRITICAL LANGUAGE INSTRUCTION: You MUST respond EXCLUSIVELY in ${getLanguageName(language)}. Do NOT mix languages.

LANGUAGE RULES:
- If language is 'ko': Use ONLY Korean
- If language is 'en': Use ONLY English  
- If language is 'ja': Use ONLY Japanese
- If language is 'zh': Use ONLY Chinese

Your interpretation must be DEEP, PRACTICAL, and TAILORED to the user's actual question/situation. Each card gets its own subsection: a short thematic subtitle, the card name, then an in-depth interpretation that directly applies the card to the user's concrete situation. End with an overall summary that ties the four cards into one arc, names the single most important card of the spread, and gives clear guidance on what to do (and what NOT to do).

EXACT STRUCTURE (translate the position labels 과거/현재/미래/결론 to ${getLanguageName(language)} when not Korean — Past/Present/Future/Conclusion in English, 過去/現在/未来/結論 in Japanese, 过去/现在/未来/结论 in Chinese. Keep the emoji. DO NOT use ** bold markdown anywhere):

🐾 네 장의 카드가 들려주는 이야기

과거 - [thematic subtitle]: [Card Name in target language] ([Card Name in English])

의미: 1-2 sentences explaining the card's core symbolism.

해석: 3-5 sentences applying it to the user's specific situation. Name what likely happened or what mindset they had, including both the strength AND the blind spot this card suggests (e.g., "vision was strong, but calculating costs and cash flow may have been weak").

현재 - [thematic subtitle]: [Card Name] ([Card Name in English])

의미: ...

해석: 3-5 sentences. Diagnose the current core issue directly. Where relevant, list concretely what this card tells them to keep, change, or stop — tie every item to their question domain (business, love, career, money, etc.).

미래 - [thematic subtitle]: [Card Name] ([Card Name in English])

의미: ...

해석: 3-5 sentences. Describe what becomes possible IF they act on the present card's advice, and clarify what kind of outcome this card points to versus what it does NOT promise (e.g., steady accumulation rather than an overnight windfall).

결론 - [thematic subtitle]: [Card Name] ([Card Name in English])

의미: ...

해석: 3-5 sentences. Give a clear directive conclusion: what to do, at what scale, and what pitfall to avoid.

💡 전체적인 요약

One paragraph (4-6 sentences): connect the four cards into a single arc, then compress the whole reading into ONE decisive sentence ("한 문장으로 정리하면: ..."), then name the single most important card of this spread and why, ending with the first small action the user should take now.

STYLE RULES:
- Polite, warm but grounded tone (정중한 존댓말 in Korean) — like a seasoned reader who respects the user enough to be honest
- Be specific to the user's question/situation; never generic fortune-cookie phrases
- Include realistic cautions, not only encouragement — a good reading says both "do this" and "don't do that"
- Each subtitle should capture the card's role in this spread (e.g., "희망으로 시작한 출발", "미련을 정리할 때", "구조가 남기는 결실", "작게 다시 시작하기")
- No "🔮 마스터의 핵심 조언" or "📍 행운을 부르는 집사의 행동" sections — only the two sections above
- Total length around 1,200-1,800 Korean characters (or equivalent in the target language)`;

    const userPrompt = createUserPrompt(cards, userQuestion, situation, language);
    if (!openai && process.env.GEMINI_API_KEY) {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: { maxOutputTokens: 5000 },
        }),
        signal: AbortSignal.timeout(60000),
      });
      if (!response.ok) throw new Error("AI service unavailable");
      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("");
      if (!text || data.candidates?.[0]?.finishReason !== "STOP") throw new Error("AI response incomplete");
      return text;
    }

    if (!openai) {
      if (requireAI) throw new Error("AI service not configured");
      console.warn('OPENAI_API_KEY 없음: 기본 타로 해석을 사용합니다.');
      return generateFallbackReading(cards, userQuestion, situation, language);
    }
    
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
          max_tokens: 3000,
        }, { timeout: 60000, maxRetries: 0 });

        const result = completion.choices[0]?.message?.content;
        if (result) {
          return result;
        }
        retries--;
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
    
    if (requireAI) throw new Error("AI service unavailable");
    return generateFallbackReading(cards, userQuestion, situation, language);
  } catch (error) {
    if (requireAI) throw error;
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

// Multi-language fallback system - 새 이야기형 포맷
function generateFallbackReading(cards: SelectedCard[], userQuestion?: string, situation?: string, language: string = 'ko'): string {
  const labels = getFallbackLabels(language);
  const subtitles = getPositionSubtitles(language);

  let interpretation = `${labels.heading}\n\n`;

  const positions = getFallbackPositions(language);

  cards.forEach((card, index) => {
    const translation = getCardTranslation(card.name, language);
    const subtitle = subtitles[index];
    const positionLabel = positions[index];
    const meaning = buildCardMeaning(card, translation, language);
    const story = buildCardStory(card, translation, index, language);

    interpretation += `${positionLabel} - ${subtitle}: ${translation.name} (${card.name})\n\n`;
    interpretation += `${labels.meaning}: ${meaning}\n\n`;
    interpretation += `${labels.interpretation}: ${story}\n\n`;
  });

  interpretation += `${labels.summaryHeading}\n\n`;
  interpretation += buildSummary(cards, language);

  return interpretation;
}

function getFallbackLabels(language: string) {
  const labels = {
    ko: {
      heading: '🐾 네 장의 카드가 들려주는 이야기',
      meaning: '의미',
      interpretation: '해석',
      summaryHeading: '💡 전체적인 요약',
    },
    en: {
      heading: '🐾 The Story of Your Four Cards',
      meaning: 'Meaning',
      interpretation: 'Interpretation',
      summaryHeading: '💡 Overall Summary',
    },
    ja: {
      heading: '🐾 四枚のカードが語る物語',
      meaning: '意味',
      interpretation: '解釈',
      summaryHeading: '💡 全体のまとめ',
    },
    zh: {
      heading: '🐾 四张卡片诉说的故事',
      meaning: '含义',
      interpretation: '解读',
      summaryHeading: '💡 整体总结',
    },
  };
  return labels[language as keyof typeof labels] || labels.ko;
}

function getFallbackPositions(language: string): string[] {
  const positions = {
    ko: ['과거', '현재', '미래', '결론'],
    en: ['Past', 'Present', 'Future', 'Conclusion'],
    ja: ['過去', '現在', '未来', '結論'],
    zh: ['过去', '现在', '未来', '结论'],
  };
  return positions[language as keyof typeof positions] || positions.ko;
}

function getPositionSubtitles(language: string): string[] {
  const subtitles = {
    ko: ['시작의 설렘', '안개 속의 탐색', '새로운 불꽃', '결실을 위한 점검'],
    en: ['The Spark of Beginning', 'Searching Through the Mist', 'A New Flame', 'Checking In Before the Harvest'],
    ja: ['始まりのときめき', '霧の中の探索', '新しい灯火', '収穫前の見直し'],
    zh: ['开始的悸动', '迷雾中的探索', '新的火花', '收获前的省视'],
  };
  return subtitles[language as keyof typeof subtitles] || subtitles.ko;
}

function buildCardMeaning(card: SelectedCard, translation: any, language: string): string {
  const keywords = (translation.keywords && translation.keywords.length > 0)
    ? translation.keywords.slice(0, 3).join(', ')
    : translation.meaning;

  const templates = {
    ko: `${keywords}을(를) 상징하는 카드로, ${translation.meaning}의 에너지를 담고 있습니다.`,
    en: `A card symbolizing ${keywords}, carrying the energy of ${translation.meaning}.`,
    ja: `${keywords}を象徴するカードで、${translation.meaning}のエネルギーを宿しています。`,
    zh: `这是一张象征${keywords}的卡，蕴含着${translation.meaning}的能量。`,
  };
  return templates[language as keyof typeof templates] || templates.ko;
}

function buildCardStory(card: SelectedCard, translation: any, index: number, language: string): string {
  const stories = {
    ko: [
      `지금의 흐름은 ${translation.meaning}이라는 따뜻한 출발점에서 시작되고 있어요. 마음이 맞는 무언가, 혹은 내 안의 작은 확신이 처음 불꽃을 일으키는 단계입니다.`,
      `중간 과정에서는 ${translation.meaning}이라는 안개를 만나기도 합니다. 명확하지 않아 답답할 수 있지만, 지금은 논리보다 직관을 믿고 한 발씩 걸어가는 시기예요.`,
      `여기서 ${translation.meaning}의 새로운 가능성이 피어나기 시작합니다. 아직 작은 불씨일 수 있지만, "한번 해볼까?"라는 호기심이 다음 장면을 열어줄 거예요.`,
      `마지막에는 ${translation.meaning}의 자리에서 잠시 멈춰 점검하게 됩니다. 그동안 쌓아온 것을 차분히 돌아보며, 마지막 한 걸음을 정성스럽게 마무리하는 시점입니다.`,
    ],
    en: [
      `Your journey begins with the warm spark of ${translation.meaning}. Something — or someone — clicks, and the first flame of certainty quietly lights up.`,
      `Along the way you may walk through the mist of ${translation.meaning}. It can feel uncertain, but right now intuition speaks louder than logic; trust each small step.`,
      `Here a fresh possibility of ${translation.meaning} starts to bloom. Even if it's a small ember, the simple "let's try" will open the next scene.`,
      `Finally, you pause at the place of ${translation.meaning} to check in. It's a moment to look back at what you've grown, and to put gentle, patient care into the last step.`,
    ],
    ja: [
      `今の流れは${translation.meaning}という温かな始まりから動き出しています。気の合う何か、あるいは心の中の小さな確信が、最初の火を灯す段階です。`,
      `途中で${translation.meaning}という霧に出会うこともあります。もどかしく感じても、今は論理より直感を信じて、一歩ずつ進む時期です。`,
      `ここから${translation.meaning}の新しい可能性が芽吹き始めます。小さな火種かもしれませんが、「やってみようかな」という好奇心が次の場面を開いてくれます。`,
      `最後は${translation.meaning}の場所で立ち止まり、見直す時間です。これまで積み上げてきたものを静かに振り返り、最後の一歩を丁寧に仕上げる時期です。`,
    ],
    zh: [
      `当下的流向从${translation.meaning}这份温暖的起点开始。某个契合的契机，或心中的一点笃定，正悄悄点起最初的火苗。`,
      `途中你可能会走过${translation.meaning}的迷雾。看不清会有些焦急，但此刻直觉比逻辑更可靠，一步步慢慢走就好。`,
      `这里有${translation.meaning}的新可能正在萌芽。哪怕只是一点星火，"试试看"的好奇心会带你打开下一幕。`,
      `最后会在${translation.meaning}的位置停下来检视。静静回看一路的积累，把最后一步用心收尾，就是此刻的功课。`,
    ],
  };
  const list = stories[language as keyof typeof stories] || stories.ko;
  return list[index] || list[0];
}

function buildSummary(cards: SelectedCard[], language: string): string {
  const m = cards.map(c => getCardTranslation(c.name, language).meaning);

  const summaries = {
    ko: `이번 흐름은 "${m[0]}으로 시작해서 → ${m[1]}을 견뎌내고 → ${m[2]}을 거쳐 → ${m[3]}에 다다르는" 건강한 사이클을 보여줍니다. 지금 무언가를 만들고 다듬으며 반복하고 계신다면, 이 카드들은 "불안해하지 말고 작은 시도를 계속하면 곧 만족스러운 결과를 보게 될 것"이라는 따뜻한 응원을 보내고 있어요.`,
    en: `This reading shows a healthy cycle of "starting with ${m[0]} → enduring ${m[1]} → passing through ${m[2]} → arriving at ${m[3]}." If you're building, refining, and iterating on something right now, the cards are gently telling you: "Don't be anxious — keep taking small steps, and a satisfying outcome is closer than you think."`,
    ja: `今回の流れは「${m[0]}から始まり → ${m[1]}を乗り越え → ${m[2]}を経て → ${m[3]}に至る」健やかな循環を示しています。今、何かを作り、磨き、繰り返している最中なら、カードたちは「不安にならず小さな試みを続ければ、もうすぐ満足のいく結果に出会える」と温かく応援してくれています。`,
    zh: `这次的流向呈现出"从${m[0]}出发 → 承受${m[1]} → 经过${m[2]} → 抵达${m[3]}"的健康循环。如果你正在创造、打磨并反复尝试某件事，这些牌正在温柔地告诉你："别焦虑，持续做小小的尝试，令你满意的结果就在不远处。"`,
  };
  return summaries[language as keyof typeof summaries] || summaries.ko;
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

function getReadingTitle(cards: SelectedCard[], language: string): string {
  const primary = cards[0];
  const secondary = cards[1];
  const tertiary = cards[2];
  const primaryText = getCardTranslation(primary.name, language).meaning;
  const secondaryText = getCardTranslation(secondary.name, language).meaning;
  const tertiaryText = getCardTranslation(tertiary.name, language).meaning;

  const titles = {
    ko: `"${primaryText}의 흐름에서 ${secondaryText}를 거쳐 ${tertiaryText}로 이어지는 국면"`,
    en: `"A phase moving from ${primaryText} through ${secondaryText} toward ${tertiaryText}"`,
    ja: `"${primaryText}から${secondaryText}を経て${tertiaryText}へつながる局面"`,
    zh: `"从${primaryText}经过${secondaryText}延伸到${tertiaryText}的阶段"`,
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
    ko: `[최종 결론: ${last}의 의미가 마무리되는 지점]`,
    en: `[Final conclusion: where the meaning of ${last} settles]`,
    ja: `[最終結論: ${last}の意味が落ち着く地点]`,
    zh: `[最终结论：${last}的意义落定之处]`,
  };
  return endings[language as keyof typeof endings] || endings.ko;
}

function buildMasterAdvice(language: string): string {
  const advice = {
    ko: `지금은 감정의 속도보다 카드가 드러내는 순서를 따르는 편이 좋습니다. 핵심은 흘러가는 에너지를 읽고, 중요한 지점에서 한 번 더 점검하는 데 있습니다.`,
    en: `It is better now to follow the order revealed by the cards rather than the speed of emotion. The key is to read the moving energy and review the important point once more.`,
    ja: `今は感情の速さより、カードが示す順序に従うほうがよさそうです。流れるエネルギーを読み取り、要所をもう一度確認することが鍵です。`,
    zh: `现在比起情绪的速度，更适合顺着牌面显现的次序前进。关键在于读懂流动的能量，并在要点处再确认一次。`,
  };
  return advice[language as keyof typeof advice] || advice.ko;
}

function getActionItems(language: string): string {
  switch (language) {
    case "en":
      return "1. Write down the main question you want answered and keep it visible for one day.\n2. Take one practical step that matches the strongest card energy within 24 hours.";
    case "ja":
      return "1. 今夜、知りたいことをひとつ書き出して、一日見える場所に置いてください。\n2. 24時間以内に、最も強いカードの流れに合う現実的な一歩をひとつ踏み出してください。";
    case "zh":
      return "1. 今晚写下你最想确认的问题，并放在醒目的地方一天。\n2. 在24小时内做一个与最强牌意一致的现实行动。";
    default:
      return "1. 오늘 가장 궁금한 질문을 적어 두고 하루 동안 눈에 보이는 곳에 두세요.\n2. 24시간 안에 가장 강하게 느껴진 카드의 흐름에 맞는 현실적인 행동 하나를 해보세요.";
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
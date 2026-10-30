export const DAILY_LANGUAGES = ["ko", "en", "ja", "zh"] as const;
export type DailyLanguage = typeof DAILY_LANGUAGES[number];

export function dailyLanguage(language: string): DailyLanguage {
  return DAILY_LANGUAGES.includes(language as DailyLanguage) ? language as DailyLanguage : "ko";
}

export const DAILY_COPY = {
  ko: {
    core: "핵심 의미", meaning: "카드 해석", advice: "오늘의 조언", caution: "주의할 점",
    unavailable: "이 카드의 해석을 찾을 수 없습니다.", home: "홈으로 돌아가기",
    intro: "오늘 마음에 담아 둘 메시지를 한 장의 카드에서 찾아보세요. 카드의 의미와 현실적인 조언을 함께 살펴보며 나에게 필요한 작은 실천을 생각해 보세요.",
  },
  en: {
    core: "Key themes", meaning: "Card meaning", advice: "Today's advice", caution: "What to watch for",
    unavailable: "A reading is unavailable for this card.", home: "Return home",
    intro: "Draw one card for a moment of reflection today. Explore its meaning and practical advice, then consider a small step that feels right for you.",
  },
  ja: {
    core: "キーワード", meaning: "カードの意味", advice: "今日のアドバイス", caution: "気をつけたいこと",
    unavailable: "このカードの解釈が見つかりません。", home: "ホームに戻る",
    intro: "一枚のカードから、今日の自分へのヒントを見つけてみませんか。カードの意味と具体的なアドバイスを読みながら、今できる小さな一歩を考えてみましょう。",
  },
  zh: {
    core: "核心含义", meaning: "卡牌解读", advice: "今日建议", caution: "注意事项",
    unavailable: "暂时找不到这张牌的解读。", home: "返回首页",
    intro: "抽取一张牌，为今天留一点思考的时间。结合牌面含义和实际建议，想一想当下可以为自己做的一件小事。",
  },
} as const;

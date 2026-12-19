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
    draw: "무료로 카드 한 장 뽑기", redraw: "다시 뽑기", backHome: "홈",
    tapHint: "카드를 눌러 크게 보기", ipuniLabel: "이푸니의 한마디",
    topicLabel: "오늘 가장 궁금한 고민 (하나만 골라도 좋아요)",
    topicLove: "💕 연애·재회", topicWork: "💼 직장", topicMoney: "💰 금전", topicHealth: "🌱 건강", topicToday: "🔮 그냥 오늘",
  },
  en: {
    core: "Key themes", meaning: "Card meaning", advice: "Today's advice", caution: "What to watch for",
    unavailable: "A reading is unavailable for this card.", home: "Return home",
    intro: "Draw one card for a moment of reflection today. Explore its meaning and practical advice, then consider a small step that feels right for you.",
    draw: "Draw one card for free", redraw: "Draw again", backHome: "Home",
    tapHint: "Tap the card to see it larger", ipuniLabel: "A word from Ipuni",
    topicLabel: "What is on your mind today? (pick one if you like)",
    topicLove: "💕 Love & reconnection", topicWork: "💼 Work", topicMoney: "💰 Money", topicHealth: "🌱 Health", topicToday: "🔮 Just today",
  },
  ja: {
    core: "キーワード", meaning: "カードの意味", advice: "今日のアドバイス", caution: "気をつけたいこと",
    unavailable: "このカードの解釈が見つかりません。", home: "ホームに戻る",
    intro: "一枚のカードから、今日の自分へのヒントを見つけてみませんか。カードの意味と具体的なアドバイスを読みながら、今できる小さな一歩を考えてみましょう。",
    draw: "無料でカードを1枚引く", redraw: "もう一度引く", backHome: "ホーム",
    tapHint: "カードをタップして大きく見る", ipuniLabel: "イプニのひとこと",
    topicLabel: "今日いちばん気になること（ひとつ選んでもいいよ）",
    topicLove: "💕 恋愛・復縁", topicWork: "💼 仕事", topicMoney: "💰 お金", topicHealth: "🌱 健康", topicToday: "🔮 今日のこと",
  },
  zh: {
    core: "核心含义", meaning: "卡牌解读", advice: "今日建议", caution: "注意事项",
    unavailable: "暂时找不到这张牌的解读。", home: "返回首页",
    intro: "抽取一张牌，为今天留一点思考的时间。结合牌面含义和实际建议，想一想当下可以为自己做的一件小事。",
    draw: "免费抽一张牌", redraw: "再抽一张", backHome: "首页",
    tapHint: "点击卡牌放大查看", ipuniLabel: "伊普尼的一句话",
    topicLabel: "今天最在意的事（选一项也可以）",
    topicLove: "💕 恋爱·复合", topicWork: "💼 工作", topicMoney: "💰 金钱", topicHealth: "🌱 健康", topicToday: "🔮 只是今天",
  },
} as const;

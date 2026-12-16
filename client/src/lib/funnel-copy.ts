// Copy for the growth actions shown after a free one-card reading:
// the four-card upsell and the share row. Kept together so the funnel can be
// reworded in one place.

export const FUNNEL_COPY = {
  ko: {
    upsell: {
      eyebrow: "한 장에서 더 나아가기",
      title: "한 장은 오늘의 한 조각입니다",
      body: "질문을 적고 4장을 직접 고르면 과거·현재·미래·결론의 흐름과 실천 조언까지 이어서 볼 수 있어요.",
      cta: "4장 리딩 보기",
      priceNote: "4장 타로 리딩 1회 2,900원 · 정기결제 없음",
      deepTitle: "더 깊이, 일곱 장으로",
      deepBody: "현재 핵심부터 숨은 변수, 외부 흐름, 장애물, 행동, 주의점, 종합 전망까지 7장으로 읽고 카드 간 충돌 분석과 실전 가이드까지 받아보세요.",
      deepCta: "7장 심층 리딩 보기",
      deepPriceNote: "심층 타로 리딩 1회 9,900원 · 정기결제 없음",
    },
    share: {
      title: "오늘의 카드 나누기",
      native: "공유하기",
      copy: "링크 복사",
      copied: "링크를 복사했습니다",
      x: "X에 공유",
      text: "오늘 이푸니타로에서 뽑은 카드",
      fail: "공유할 수 없습니다. 링크를 복사해 주세요.",
    },
  },
  en: {
    upsell: {
      eyebrow: "Go beyond one card",
      title: "One card is a single piece of today",
      body: "Write your question and choose four cards yourself to read the flow of past, present, future and conclusion, with practical advice at the end.",
      cta: "See the four-card reading",
      priceNote: "Four-card tarot reading: USD $1.99 per reading · no subscription",
      deepTitle: "Go deeper with seven cards",
      deepBody: "Read Core Situation, Hidden Influence, External Flow, Obstacle, Recommended Action, What to Avoid and Overall Outcome — with card conflict analysis and a practical action guide.",
      deepCta: "See the 7-card deep reading",
      deepPriceNote: "Deep tarot reading: USD $9.99 per reading · no subscription",
    },
    share: {
      title: "Share today's card",
      native: "Share",
      copy: "Copy link",
      copied: "Link copied",
      x: "Share on X",
      text: "Today's card from Ipunitaro",
      fail: "Sharing is unavailable. Please copy the link.",
    },
  },
  ja: {
    upsell: {
      eyebrow: "1枚からもう一歩",
      title: "1枚は今日のひとつの断片です",
      body: "質問を書いて4枚を自分で選ぶと、過去・現在・未来・結論の流れと実践のアドバイスまで読めます。",
      cta: "4枚リーディングを見る",
      priceNote: "4枚タロットリーディング1回 USD $1.99 · 定期購読なし",
      deepTitle: "さらに深く、7枚で",
      deepBody: "現在の核心から隠れた要因、外的な流れ、障害、推奨される行動、避けるべき選択、総合的な見通しまで7枚で読み、カードの葛藤分析と実践ガイドも受け取れます。",
      deepCta: "7枚深掘りリーディングを見る",
      deepPriceNote: "深掘りタロットリーディング1回 USD $9.99 · 定期購読なし",
    },
    share: {
      title: "今日のカードをシェア",
      native: "シェア",
      copy: "リンクをコピー",
      copied: "リンクをコピーしました",
      x: "Xでシェア",
      text: "イプニタロで引いた今日のカード",
      fail: "シェアできません。リンクをコピーしてください。",
    },
  },
  zh: {
    upsell: {
      eyebrow: "从一张再往前一步",
      title: "一张牌只是今天的一个片段",
      body: "写下问题并亲自选择四张牌，可以顺着过去、现在、未来、结论的脉络读到具体建议。",
      cta: "查看四张牌解读",
      priceNote: "四张塔罗解读每次 USD $1.99 · 无订阅",
      deepTitle: "再深入一些，用七张牌",
      deepBody: "从当前核心到隐藏因素、外部环境、最大障碍、建议行动、应避免的选择和综合展望，用7张牌解读，并获得牌面冲突分析与实战行动指南。",
      deepCta: "查看7张深度解读",
      deepPriceNote: "深度塔罗解读每次 USD $9.99 · 无订阅",
    },
    share: {
      title: "分享今天的牌",
      native: "分享",
      copy: "复制链接",
      copied: "已复制链接",
      x: "分享到 X",
      text: "我在伊普尼塔罗抽到的今日牌",
      fail: "无法分享，请复制链接。",
    },
  },
} as const;

export type FunnelLanguage = keyof typeof FUNNEL_COPY;

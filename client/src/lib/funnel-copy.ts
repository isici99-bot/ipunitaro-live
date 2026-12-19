// Copy for the growth actions shown after a free one-card reading:
// the four-card upsell and the share row. Kept together so the funnel can be
// reworded in one place.

export const FUNNEL_COPY = {
  ko: {
    upsell: {
      eyebrow: "한 장에서 더 나아가기",
      title: "한 장은 오늘의 한 조각입니다",
      body: "질문을 적고 4장을 직접 고르면 과거·현재·미래·결론의 흐름과 실천 조언까지 이어서 볼 수 있어요.",
      cta: "내 질문으로 4장 리딩 보기 · 2,900원",
      priceNote: "정기결제 없음 · 1회 결제",
      deepLink: "더 깊게: 7장 심층 9,900원 →",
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
      cta: "Read 4 cards for my question · $1.99",
      priceNote: "No subscription · one-time payment",
      deepLink: "Go deeper: 7-card deep reading $9.99 →",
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
      cta: "わたしの質問で4枚リーディングを見る · $1.99",
      priceNote: "定期購読なし · 1回払い",
      deepLink: "さらに深く：7枚深掘り $9.99 →",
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
      cta: "用我的问题看4张牌解读 · $1.99",
      priceNote: "无订阅 · 单次支付",
      deepLink: "更深入：7张深度解读 $9.99 →",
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

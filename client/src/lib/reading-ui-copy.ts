export const READING_UI_COPY = {
  ko: {
    history: "구매 내역",
    notice: "4카드 리딩은 이용권 1개 사용 · 일일 단일카드는 무료",
    failed: "해석 생성 실패",
    retry: "같은 카드로 다시 시도하면 저장된 결과를 복구하거나 해석을 다시 생성합니다. 중복 차감하지 않습니다.",
  },
  en: {
    history: "Purchase history",
    notice: "A four-card reading uses one ticket · Daily single-card readings are free",
    failed: "Unable to generate your reading",
    retry: "Retry with the same cards to recover a saved reading or generate it again. You will not be charged twice.",
  },
  ja: {
    history: "購入履歴",
    notice: "4枚のリーディングにはチケットを1枚使用します。一日一枚のリーディングは無料です。",
    failed: "リーディングを作成できませんでした",
    retry: "同じカードで再試行すると、保存済みの結果を復元するか、解釈を再生成します。チケットが二重に消費されることはありません。",
  },
  zh: {
    history: "购买记录",
    notice: "四张牌解读使用一张次数券，每日单张牌解读免费。",
    failed: "暂时无法生成解读",
    retry: "请使用相同的牌重试，以恢复已保存的结果或重新生成解读。不会重复扣除次数。",
  },
} as const;

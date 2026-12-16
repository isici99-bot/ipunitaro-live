import { CARD_TRANSLATIONS } from "./tarot-translations";

/**
 * Shared contract for the 7-card deep reading (DEEP_1, 9,900원 / USD 9.99).
 * The server prompt and the result screen both read these headings, so the
 * model output is rendered the same way in all four languages.
 */

export type DeepLanguage = "ko" | "en" | "ja" | "zh";

export const DEEP_POSITION_KEYS = [
  "core", "hidden", "external", "obstacle", "action", "caution", "outcome",
] as const;

export type DeepPositionKey = typeof DEEP_POSITION_KEYS[number];

export const DEEP_POSITIONS: Record<DeepLanguage, Record<DeepPositionKey, string>> = {
  ko: {
    core: "현재 핵심",
    hidden: "숨은 변수",
    external: "외부 흐름",
    obstacle: "가장 큰 장애물",
    action: "권장 행동",
    caution: "피해야 할 선택",
    outcome: "종합 전망",
  },
  en: {
    core: "Core Situation",
    hidden: "Hidden Influence",
    external: "External Flow",
    obstacle: "Biggest Obstacle",
    action: "Recommended Action",
    caution: "What to Avoid",
    outcome: "Overall Outcome",
  },
  ja: {
    core: "現在の核心",
    hidden: "隠れた要因",
    external: "外的な流れ",
    obstacle: "最大の障害",
    action: "推奨される行動",
    caution: "避けるべき選択",
    outcome: "総合的な見通し",
  },
  zh: {
    core: "当前核心",
    hidden: "隐藏因素",
    external: "外部环境",
    obstacle: "最大障碍",
    action: "建议行动",
    caution: "应避免的选择",
    outcome: "综合展望",
  },
};

export const DEEP_HEADINGS: Record<DeepLanguage, {
  title: string;
  verdict: string;
  flow: string;
  guide: string;
  doNow: string;
  avoid: string;
  watch: string;
  outcome: string;
  meaning: string;
  interpretation: string;
}> = {
  ko: {
    title: "🐾 일곱 장의 카드가 들려주는 심층 이야기",
    verdict: "⭐ 핵심 답변",
    flow: "🔗 카드 흐름과 충돌 분석",
    guide: "🧭 실전 행동 가이드",
    doNow: "지금 바로 할 일",
    avoid: "피해야 할 선택",
    watch: "앞으로 관찰할 신호",
    outcome: "💡 종합 전망",
    meaning: "의미",
    interpretation: "해석",
  },
  en: {
    title: "🐾 The Deep Story of Your Seven Cards",
    verdict: "⭐ Executive Verdict",
    flow: "🔗 Card Flow and Conflict Analysis",
    guide: "🧭 Practical Action Guide",
    doNow: "Do Now",
    avoid: "What to Avoid",
    watch: "Signs to Watch",
    outcome: "💡 Overall Outcome",
    meaning: "Meaning",
    interpretation: "Interpretation",
  },
  ja: {
    title: "🐾 七枚のカードが語る深層リーディング",
    verdict: "⭐ 核心の答え",
    flow: "🔗 カードの流れと葛藤の分析",
    guide: "🧭 実践アクションガイド",
    doNow: "今すぐやること",
    avoid: "避けるべき選択",
    watch: "これから観察するサイン",
    outcome: "💡 総合的な見通し",
    meaning: "意味",
    interpretation: "解釈",
  },
  zh: {
    title: "🐾 七张牌讲述的深度故事",
    verdict: "⭐ 核心答案",
    flow: "🔗 牌面流向与冲突分析",
    guide: "🧭 实战行动指南",
    doNow: "现在立刻要做的事",
    avoid: "应避免的选择",
    watch: "接下来要观察的信号",
    outcome: "💡 综合展望",
    meaning: "含义",
    interpretation: "解读",
  },
};

export const DEEP_UI_COPY: Record<DeepLanguage, {
  badge: string;
  selectInstruction: string;
  submitCards: string;
  verdictTitle: string;
  flowTitle: string;
  guideTitle: string;
  outcomeTitle: string;
  copyAll: string;
  copied: string;
  copyFailed: string;
  download: string;
  share: string;
  shareTitle: string;
  documentTitle: string;
  questionLabel: string;
  dateLabel: string;
  cardsLabel: string;
  aiDisclosure: string;
  loading: string;
  modeNote: string;
}> = {
  ko: {
    badge: "심층 리딩",
    selectInstruction: "직감으로 7장의 카드를 선택해주세요",
    submitCards: "일곱 장의 카드 펼치기",
    verdictTitle: "핵심 답변",
    flowTitle: "카드 흐름과 충돌 분석",
    guideTitle: "실전 행동 가이드",
    outcomeTitle: "종합 전망",
    copyAll: "전체 내용 복사",
    copied: "심층 리딩 전체 내용을 복사했습니다",
    copyFailed: "복사하지 못했습니다. 화면의 내용을 길게 눌러 선택해 주세요.",
    download: "텍스트로 저장",
    share: "공유하기",
    shareTitle: "이푸니타로 심층 리딩",
    documentTitle: "이푸니타로 심층 타로 리딩",
    questionLabel: "질문",
    dateLabel: "날짜",
    cardsLabel: "카드",
    aiDisclosure: "심층 타로 해석은 생성형 인공지능(AI)을 활용해 생성됩니다. 오류가 있을 수 있으므로 참고용으로 이용해 주세요.",
    loading: "일곱 장의 카드를 깊이 읽고 있습니다…",
    modeNote: "7장 심층 스프레드 · 핵심 답변 · 흐름과 충돌 분석 · 실전 행동 가이드",
  },
  en: {
    badge: "Deep reading",
    selectInstruction: "Choose seven cards by intuition",
    submitCards: "Reveal your seven cards",
    verdictTitle: "Executive Verdict",
    flowTitle: "Card Flow and Conflict Analysis",
    guideTitle: "Practical Action Guide",
    outcomeTitle: "Overall Outcome",
    copyAll: "Copy full reading",
    copied: "The full deep reading has been copied",
    copyFailed: "Could not copy. Press and hold the text to select it.",
    download: "Save as text",
    share: "Share",
    shareTitle: "Ipunitaro deep reading",
    documentTitle: "Ipunitaro Deep Tarot Reading",
    questionLabel: "Question",
    dateLabel: "Date",
    cardsLabel: "Cards",
    aiDisclosure: "Deep tarot interpretations are generated using generative AI. They may contain errors and are for reference only.",
    loading: "Reading the seven cards in depth…",
    modeNote: "7-card deep spread · Executive verdict · Flow and conflict analysis · Action guide",
  },
  ja: {
    badge: "深掘りリーディング",
    selectInstruction: "直感で7枚のカードを選んでください",
    submitCards: "七枚のカードを開く",
    verdictTitle: "核心の答え",
    flowTitle: "カードの流れと葛藤の分析",
    guideTitle: "実践アクションガイド",
    outcomeTitle: "総合的な見通し",
    copyAll: "全文をコピー",
    copied: "深掘りリーディングの全文をコピーしました",
    copyFailed: "コピーできませんでした。本文を長押しして選択してください。",
    download: "テキストとして保存",
    share: "共有する",
    shareTitle: "イプニタロ 深掘りリーディング",
    documentTitle: "イプニタロ 深掘りタロットリーディング",
    questionLabel: "質問",
    dateLabel: "日付",
    cardsLabel: "カード",
    aiDisclosure: "深掘りタロットの解釈は生成AIを利用して作成されます。誤りが含まれる場合があるため、参考としてご利用ください。",
    loading: "七枚のカードを深く読み解いています…",
    modeNote: "7枚深層スプレッド · 核心の答え · 流れと葛藤の分析 · 実践ガイド",
  },
  zh: {
    badge: "深度解读",
    selectInstruction: "请凭直觉选择7张牌",
    submitCards: "翻开七张牌",
    verdictTitle: "核心答案",
    flowTitle: "牌面流向与冲突分析",
    guideTitle: "实战行动指南",
    outcomeTitle: "综合展望",
    copyAll: "复制全部内容",
    copied: "已复制深度解读全部内容",
    copyFailed: "复制失败，请长按正文手动选择。",
    download: "保存为文本",
    share: "分享",
    shareTitle: "伊普尼塔罗深度解读",
    documentTitle: "伊普尼塔罗深度塔罗解读",
    questionLabel: "问题",
    dateLabel: "日期",
    cardsLabel: "牌面",
    aiDisclosure: "深度塔罗解读由生成式人工智能（AI）生成，可能存在错误，仅供参考。",
    loading: "正在深入解读七张牌…",
    modeNote: "7张深度牌阵 · 核心答案 · 流向与冲突分析 · 实战行动指南",
  },
};

export function deepPositions(language: string) {
  return DEEP_POSITIONS[(language as DeepLanguage) in DEEP_POSITIONS ? language as DeepLanguage : "ko"];
}

export function deepHeadings(language: string) {
  return DEEP_HEADINGS[(language as DeepLanguage) in DEEP_HEADINGS ? language as DeepLanguage : "ko"];
}

export function deepUiCopy(language: string) {
  return DEEP_UI_COPY[(language as DeepLanguage) in DEEP_UI_COPY ? language as DeepLanguage : "ko"];
}

export interface DeepDocumentCard {
  /** Card name as stored on SelectedCard (English key). */
  name: string;
  /** Position label already localized for the reading's language. */
  position: string;
}

/**
 * Plain-text archive of the whole deep reading: question, the seven cards in
 * order, then the complete AI interpretation exactly as shown on screen.
 */
export function buildDeepReadingDocument(input: {
  language: string;
  question?: string;
  situation?: string;
  cards: DeepDocumentCard[];
  interpretation: string;
  date?: Date;
}) {
  const lang = (input.language as DeepLanguage) in DEEP_UI_COPY ? input.language as DeepLanguage : "ko";
  const copy = DEEP_UI_COPY[lang];
  const headings = DEEP_HEADINGS[lang];
  const positions = DEEP_POSITIONS[lang];
  const date = (input.date ?? new Date()).toLocaleDateString(
    { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" }[lang],
    { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" },
  );
  const cardName = (name: string) => {
    const translation = CARD_TRANSLATIONS[name]?.[lang];
    return translation?.name || name;
  };
  const lines: string[] = [copy.documentTitle, `${copy.dateLabel}: ${date}`];
  if (input.question?.trim()) lines.push(`${copy.questionLabel}: ${input.question.trim()}`);
  lines.push("", `${copy.cardsLabel}:`);
  input.cards.forEach((card, index) => {
    lines.push(`${index + 1}. ${card.position} — ${cardName(card.name)}`);
  });
  lines.push("", "—".repeat(20), "", headings.title, "", input.interpretation.trim(), "");
  return lines.join("\n");
}

/** Fallback labels used when the AI omitted a section heading entirely. */
export function deepPositionLabel(language: string, index: number) {
  const positions = deepPositions(language);
  return positions[DEEP_POSITION_KEYS[index]] || positions.core;
}

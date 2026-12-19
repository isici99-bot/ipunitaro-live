import type { DailyLanguage } from "./daily-fortune-copy";

export type DailyTopic = "love" | "work" | "money" | "health" | "today";
export const DAILY_TOPICS: readonly DailyTopic[] = ["love", "work", "money", "health", "today"];

const TOPIC_KEY: Record<DailyTopic, "topicLove" | "topicWork" | "topicMoney" | "topicHealth" | "topicToday"> = {
  love: "topicLove",
  work: "topicWork",
  money: "topicMoney",
  health: "topicHealth",
  today: "topicToday",
};

export function dailyTopicKey(topic: DailyTopic) {
  return TOPIC_KEY[topic];
}

export function isDailyTopic(value: unknown): value is DailyTopic {
  return typeof value === "string" && (DAILY_TOPICS as readonly string[]).includes(value);
}

type DailyLineInput = { name: string; keywords: string; advice: string };

// Ipuni's short one- or two-line opener for the chosen worry. It is built from
// the card's own keywords and advice, so it stays consistent with the detailed
// reading shown below and works for all 78 cards in every language.
const TEMPLATES: Record<DailyLanguage, Record<DailyTopic, (line: DailyLineInput) => string>> = {
  ko: {
    love: ({ name, keywords, advice }) => `연애·재회, 궁금했구나. 오늘의 카드는 ${name}야. ${keywords}의 기운이 보여. ${advice}`,
    work: ({ name, keywords, advice }) => `직장 일, 마음 쓰였겠다. 오늘의 카드는 ${name}야. ${keywords}의 기운이 보여. ${advice}`,
    money: ({ name, keywords, advice }) => `금전 걱정, 궁금했구나. 오늘의 카드는 ${name}야. ${keywords}의 기운이 보여. ${advice}`,
    health: ({ name, keywords, advice }) => `몸과 마음, 함께 살펴보자. 오늘의 카드는 ${name}야. ${keywords}의 기운이 보여. ${advice}`,
    today: ({ name, keywords, advice }) => `오늘 하루, 함께 보자. 오늘의 카드는 ${name}야. ${keywords}의 기운이 보여. ${advice}`,
  },
  en: {
    love: ({ name, keywords, advice }) => `Love and reconnection on your mind? Today's card is ${name}. ${keywords} is in the air. ${advice}`,
    work: ({ name, keywords, advice }) => `Work worries, hm? Today's card is ${name}. ${keywords} is in the air. ${advice}`,
    money: ({ name, keywords, advice }) => `Money on your mind? Today's card is ${name}. ${keywords} is in the air. ${advice}`,
    health: ({ name, keywords, advice }) => `Let's look after body and mind. Today's card is ${name}. ${keywords} is in the air. ${advice}`,
    today: ({ name, keywords, advice }) => `Just today, then. Today's card is ${name}. ${keywords} is in the air. ${advice}`,
  },
  ja: {
    love: ({ name, keywords, advice }) => `恋愛・復縁が気になるんだね。今日のカードは「${name}」。${keywords}の気配だよ。${advice}`,
    work: ({ name, keywords, advice }) => `お仕事のことが気になるんだね。今日のカードは「${name}」。${keywords}の気配だよ。${advice}`,
    money: ({ name, keywords, advice }) => `お金のことが気になるんだね。今日のカードは「${name}」。${keywords}の気配だよ。${advice}`,
    health: ({ name, keywords, advice }) => `心と体をいたわろうね。今日のカードは「${name}」。${keywords}の気配だよ。${advice}`,
    today: ({ name, keywords, advice }) => `今日のことを聞いてくれたんだね。今日のカードは「${name}」。${keywords}の気配だよ。${advice}`,
  },
  zh: {
    love: ({ name, keywords, advice }) => `恋爱、复合，很在意吧。今天的牌是「${name}」。${keywords}的气息。${advice}`,
    work: ({ name, keywords, advice }) => `工作上的事让你惦记了吧。今天的牌是「${name}」。${keywords}的气息。${advice}`,
    money: ({ name, keywords, advice }) => `钱的事让你操心了吧。今天的牌是「${name}」。${keywords}的气息。${advice}`,
    health: ({ name, keywords, advice }) => `身心都要好好照顾。今天的牌是「${name}」。${keywords}的气息。${advice}`,
    today: ({ name, keywords, advice }) => `就问今天呀。今天的牌是「${name}」。${keywords}的气息。${advice}`,
  },
};

export function getIpuniOneLiner(line: DailyLineInput, language: DailyLanguage, topic: DailyTopic): string {
  return TEMPLATES[language][topic](line);
}

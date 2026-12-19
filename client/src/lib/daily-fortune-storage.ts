import { isDailyTopic, type DailyTopic } from "./daily-fortune-ipuni";

const STORAGE_KEY = "ipunitaro-daily-card-v1";

export interface SavedDailyCard {
  date: string;
  cardId: number;
  topic: DailyTopic;
}

/** Calendar day in Korea (the site's business day), e.g. 2026-12-19. */
export function todayKst(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function readSavedDailyCard(now = new Date()): SavedDailyCard | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedDailyCard>;
    if (parsed.date !== todayKst(now)) return null;
    if (typeof parsed.cardId !== "number" || !Number.isInteger(parsed.cardId) || parsed.cardId < 0 || parsed.cardId > 77) return null;
    return { date: parsed.date, cardId: parsed.cardId, topic: isDailyTopic(parsed.topic) ? parsed.topic : "today" };
  } catch {
    return null;
  }
}

export function saveDailyCard(cardId: number, topic: DailyTopic, now = new Date()): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayKst(now), cardId, topic }));
  } catch {
    /* storage unavailable (private mode) — the draw still works for this visit */
  }
}

/** Reads ?card=<id> from the address for shared results. Returns null when absent/invalid. */
export function cardIdFromUrl(search = window.location.search): number | null {
  try {
    const raw = new URLSearchParams(search).get("card");
    if (raw === null || !/^\d{1,2}$/.test(raw)) return null;
    const id = Number(raw);
    return id >= 0 && id <= 77 ? id : null;
  } catch {
    return null;
  }
}

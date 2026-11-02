// A single site-wide campaign. Unset/invalid dates fail closed.
// YYYY-MM-DD means midnight in Korea; endAt is exclusive.
export function readingPromotion(now = Date.now(), startDate = process.env.READING_PROMOTION_START_DATE) {
  const inactive = { active: false, startAt: null, endAt: null } as {
    active: boolean; startAt: string | null; endAt: string | null;
  };
  if (!startDate || !/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return inactive;
  const start = Date.parse(`${startDate}T00:00:00+09:00`);
  if (!Number.isFinite(start) || new Date(start + 9 * 3600000).toISOString().slice(0, 10) !== startDate) return inactive;
  const end = start + 15 * 86400000;
  return { active: now >= start && now < end, startAt: new Date(start).toISOString(), endAt: new Date(end).toISOString() };
}

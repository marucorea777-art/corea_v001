export interface Schedule {
  /** Months (1-12) in which the festival usually runs. */
  months: number[];
  /** Announced dates, YYYY-MM-DD in Korea time. Leave out until the organiser publishes them. */
  start?: string;
  end?: string;
  /** Page the dates were checked against. */
  source?: string;
}

export type Status = "now" | "soon" | "later" | "usual";

/** Today's date in Korea as YYYY-MM-DD. */
export const koreaToday = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(now);

const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

/** "usual" means no announced dates ahead, only the usual months. */
export function getStatus(s: Schedule, today: string): Status {
  if (!s.start || !s.end || today > s.end) return "usual";
  if (today >= s.start) return "now";
  return days(today, s.start) <= 45 ? "soon" : "later";
}

const monthsAway = (s: Schedule, today: string) => {
  const current = Number(today.slice(5, 7));
  return Math.min(...s.months.map((m) => (m - current + 12) % 12));
};

/** Running first, then announced by start date, then by how close the usual month is. */
export function byUpcoming(today: string) {
  const rank = { now: 0, soon: 1, later: 2, usual: 3 };
  return (a: Schedule, b: Schedule) => {
    const sa = getStatus(a, today);
    const sb = getStatus(b, today);
    if (sa !== sb) return rank[sa] - rank[sb];
    if (sa === "usual") return monthsAway(a, today) - monthsAway(b, today);
    return (sa === "now" ? a.end! : a.start!).localeCompare(sb === "now" ? b.end! : b.start!);
  };
}

export function formatDates(s: Schedule, lang: string): string {
  if (!s.start || !s.end) return "";
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat([lang === "zh" ? "zh-CN" : lang, "en"], opts).formatRange(new Date(s.start), new Date(s.end));
}

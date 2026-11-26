import type { YearMonth } from "@/data/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parse(ym: YearMonth): [year: number, month: number] {
  const [y, m] = ym.split("-").map(Number);
  return [y, m];
}

/** "2024-06" → "Jun 2024" */
export function formatMonth(ym: YearMonth): string {
  const [y, m] = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "2024-06", null → "Jun 2024 – Present" */
export function formatRange(start: YearMonth, end: YearMonth | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}

/** Months between two dates, counting both ends like LinkedIn does. */
export function monthsBetween(start: YearMonth, end: YearMonth): number {
  const [sy, sm] = parse(start);
  const [ey, em] = parse(end);
  return Math.max(1, (ey - sy) * 12 + (em - sm) + 1);
}

/** 29 → "2 yrs 5 mos" */
export function formatMonths(total: number): string {
  const y = Math.floor(total / 12);
  const m = total % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** Current month as "YYYY-MM" (evaluated at build time on the server). */
export function currentMonth(now = new Date()): YearMonth {
  return `${now.getFullYear()}-${now.getMonth() + 1}` as YearMonth;
}

/** Year only, for compact education ranges: "2021 – 2023". */
export function yearRange(start: YearMonth, end: YearMonth): string {
  return `${parse(start)[0]} – ${parse(end)[0]}`;
}

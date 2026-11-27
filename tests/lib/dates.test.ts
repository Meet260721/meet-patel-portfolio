import { describe, expect, it } from "vitest";
import { currentMonth, formatMonth, formatMonths, formatRange, formatYear, monthsBetween } from "@/lib/dates";

describe("dates", () => {
  it("formats months and ranges", () => {
    expect(formatMonth("2024-06")).toBe("Jun 2024");
    expect(formatRange("2023-11", "2024-06")).toBe("Nov 2023 – Jun 2024");
    expect(formatRange("2024-06", null)).toBe("Jun 2024 – Present");
    expect(formatYear("2021-09")).toBe("2021");
  });

  it("counts months inclusively, like LinkedIn", () => {
    expect(monthsBetween("2023-11", "2024-06")).toBe(8);
    expect(monthsBetween("2024-06", "2024-06")).toBe(1);
    expect(monthsBetween("2024-06", "2024-01")).toBe(1); // never below 1
  });

  it("formats durations", () => {
    expect(formatMonths(8)).toBe("8 mos");
    expect(formatMonths(12)).toBe("1 yr");
    expect(formatMonths(29)).toBe("2 yrs 5 mos");
    expect(formatMonths(1)).toBe("1 mo");
  });

  it("returns the current month", () => {
    expect(currentMonth(new Date(2026, 10, 26))).toBe("2026-11");
  });
});

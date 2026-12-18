import { describe, expect, it } from "vitest";
import { hash, pickDaily, utcDay } from "@/app/lib/daily";
import { getAllIdioms } from "@/app/lib/idioms";

const idioms = getAllIdioms();

describe("idiom of the day", () => {
  it("is the same for a fixed date, every time", () => {
    const first = pickDaily(idioms, "2027-01-01");
    for (let i = 0; i < 5; i++) expect(pickDaily(idioms, "2027-01-01")?.id).toBe(first?.id);
    expect(pickDaily([...idioms].reverse(), "2027-01-01")?.id).toBe(first?.id);
  });

  it("changes from day to day", () => {
    const week = ["2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07"];
    expect(new Set(week.map((d) => pickDaily(idioms, d)?.id)).size).toBeGreaterThan(4);
  });

  it("prefers idioms with a Persian equivalent", () => {
    for (let d = 1; d <= 28; d++) {
      const day = `2027-02-${String(d).padStart(2, "0")}`;
      expect(pickDaily(idioms, day)?.persianEquivalents.length).toBeGreaterThan(0);
    }
  });

  it("falls back to any idiom when none has an equivalent", () => {
    const none = [{ id: "x", persianEquivalents: [] }];
    expect(pickDaily(none, "2027-01-01")?.id).toBe("x");
    expect(pickDaily([], "2027-01-01")).toBeUndefined();
  });

  it("uses the UTC day", () => {
    expect(utcDay(new Date("2027-01-01T23:30:00-05:00"))).toBe("2027-01-02");
    expect(hash("2027-01-01")).toBe(hash("2027-01-01"));
  });
});

import { describe, expect, it } from "vitest";
import { addDays, answer, BOXES, dayKey, dueIds, INTERVALS, isDue, newCard, parseReviewState } from "@/app/lib/leitner";

const TODAY = "2026-12-18";

describe("leitner", () => {
  it("uses five boxes of 1, 2, 4, 8 and 16 days", () => {
    expect(BOXES).toBe(5);
    expect([...INTERVALS]).toEqual([1, 2, 4, 8, 16]);
  });

  it("adds days across months, years and leap days", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2026-03-28", 16)).toBe("2026-04-13");
    expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });

  it("a new card is due today, in box 1", () => {
    expect(newCard(TODAY)).toEqual({ box: 1, due: TODAY });
    expect(isDue(undefined, TODAY)).toBe(true);
  });

  it("knowing it moves the card up one box and waits that box's interval", () => {
    let card = answer(undefined, true, TODAY);
    expect(card).toEqual({ box: 2, due: "2026-12-20" });
    card = answer(card, true, "2026-12-20");
    expect(card).toEqual({ box: 3, due: "2026-12-24" });
    card = answer(card, true, "2026-12-24");
    expect(card).toEqual({ box: 4, due: "2027-01-01" });
    card = answer(card, true, "2027-01-01");
    expect(card).toEqual({ box: 5, due: "2027-01-17" });
  });

  it("stays in the last box", () => {
    expect(answer({ box: 5, due: TODAY }, true, TODAY)).toEqual({ box: 5, due: "2027-01-03" });
  });

  it("not knowing it sends the card back to box 1, due tomorrow", () => {
    expect(answer({ box: 4, due: TODAY }, false, TODAY)).toEqual({ box: 1, due: "2026-12-19" });
  });

  it("lists saved ids that are due, in saved order", () => {
    const state = {
      a: { box: 2, due: "2026-12-17" },
      b: { box: 3, due: "2026-12-25" },
      c: { box: 1, due: TODAY },
    };
    expect(dueIds(["c", "b", "new", "a"], state, TODAY)).toEqual(["c", "new", "a"]);
    expect(isDue(state.b, "2026-12-25")).toBe(true);
  });

  it("ignores broken stored state", () => {
    expect(parseReviewState(null)).toEqual({});
    expect(parseReviewState("not json")).toEqual({});
    expect(parseReviewState("[]")).toEqual({});
    expect(
      parseReviewState(
        JSON.stringify({ ok: { box: 2, due: TODAY }, badBox: { box: 9, due: TODAY }, badDue: { box: 1, due: "soon" }, nul: null })
      )
    ).toEqual({ ok: { box: 2, due: TODAY } });
  });
});

/**
 * Leitner review, kept free of React and the browser so it can be tested.
 * Five boxes; a card in box n comes back after INTERVALS[n - 1] days.
 * Days are local calendar days written as YYYY-MM-DD.
 */

export const INTERVALS = [1, 2, 4, 8, 16] as const;
export const BOXES = INTERVALS.length;

export interface Card {
  /** 1 to 5 */
  box: number;
  /** The day it is due, YYYY-MM-DD */
  due: string;
}

export type ReviewState = Record<string, Card>;

const pad = (n: number) => String(n).padStart(2, "0");

/** The local calendar day of a date, as YYYY-MM-DD. */
export const dayKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** The day `days` after `day` (both YYYY-MM-DD). */
export function addDays(day: string, days: number): string {
  const [y, m, d] = day.split("-").map(Number);
  // Noon avoids daylight-saving edges.
  return dayKey(new Date(y, m - 1, d + days, 12));
}

/** A card that was just saved: box 1, due today. */
export const newCard = (today: string): Card => ({ box: 1, due: today });

/**
 * After an answer: known moves the card up one box (it stays in the last
 * one) and waits that box's interval; not known sends it back to box 1,
 * due tomorrow.
 */
export function answer(card: Card | undefined, known: boolean, today: string): Card {
  const box = known ? Math.min((card?.box ?? 1) + 1, BOXES) : 1;
  return { box, due: addDays(today, INTERVALS[box - 1]) };
}

export const isDue = (card: Card | undefined, today: string): boolean => !card || card.due <= today;

/** The saved ids to review today, in the order they were saved. Unseen ones are due. */
export const dueIds = (saved: string[], state: ReviewState, today: string): string[] =>
  saved.filter((id) => isDue(state[id], today));

/** Reads stored state, dropping anything malformed. */
export function parseReviewState(raw: string | null): ReviewState {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    const state: ReviewState = {};
    for (const [id, card] of Object.entries(value as Record<string, unknown>)) {
      const c = card as Partial<Card> | null;
      if (
        c &&
        Number.isInteger(c.box) &&
        (c.box as number) >= 1 &&
        (c.box as number) <= BOXES &&
        typeof c.due === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(c.due)
      ) {
        state[id] = { box: c.box as number, due: c.due };
      }
    }
    return state;
  } catch {
    return {};
  }
}

"use client";

import { useSyncExternalStore } from "react";
import { answer, dayKey, dueIds, parseReviewState, type ReviewState } from "./leitner";

/**
 * Everything the user keeps lives in this browser's localStorage, nowhere else.
 * Snapshots are the raw stored strings, so React compares them cheaply, and
 * other tabs stay in sync through the `storage` event.
 */

export const SAVED_KEY = "ling00:saved:v1";
export const REVIEW_KEY = "ling00:review:v1";

const LOCAL_EVENT = "ling00:storage";

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // storage blocked (private mode, disabled cookies)
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Full or blocked: keep working for this page view.
  }
  window.dispatchEvent(new Event(LOCAL_EVENT));
}

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === SAVED_KEY || e.key === REVIEW_KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LOCAL_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LOCAL_EVENT, onChange);
  };
}

/* ---------- saved ids ---------- */

const parseCache = new Map<string | null, string[]>();

/** Saved ids, newest first. Anything that isn't a list of strings counts as empty. */
export function parseSaved(raw: string | null): string[] {
  const hit = parseCache.get(raw);
  if (hit) return hit;
  let ids: string[] = [];
  try {
    const value: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(value)) ids = Array.from(new Set(value.filter((x): x is string => typeof x === "string")));
  } catch {
    ids = [];
  }
  parseCache.clear();
  parseCache.set(raw, ids);
  return ids;
}

const EMPTY: string[] = [];

/**
 * The saved ids, newest first. Empty during server rendering and hydration.
 * Callers drop ids that are no longer in the data.
 */
export function useSaved(): string[] {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(SAVED_KEY),
    () => null
  );
  return raw === null ? EMPTY : parseSaved(raw);
}

/** True once the page runs in the browser, so stored values are real. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

export function toggleSaved(id: string) {
  const ids = parseSaved(read(SAVED_KEY));
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
  write(SAVED_KEY, JSON.stringify(next));
}

/* ---------- review ---------- */

let reviewCache: { raw: string | null; state: ReviewState } = { raw: null, state: {} };

const reviewState = (raw: string | null): ReviewState => {
  if (reviewCache.raw !== raw) reviewCache = { raw, state: parseReviewState(raw) };
  return reviewCache.state;
};

const EMPTY_STATE: ReviewState = {};

export function useReviewState(): ReviewState {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(REVIEW_KEY),
    () => null
  );
  return raw === null ? EMPTY_STATE : reviewState(raw);
}

/** Today's local day; refreshed whenever stored data changes. */
export const today = () => dayKey(new Date());

export function recordAnswer(id: string, known: boolean) {
  const state = reviewState(read(REVIEW_KEY));
  const day = today();
  write(REVIEW_KEY, JSON.stringify({ ...state, [id]: answer(state[id], known, day) }));
}

/** Saved ids that still exist in the data. */
export function useKnownSaved(known: ReadonlySet<string>): string[] {
  const saved = useSaved();
  return saved.filter((id) => known.has(id));
}

/** Saved idioms (that still exist) due for review today. */
export function useDueIds(known: ReadonlySet<string>): string[] {
  const saved = useKnownSaved(known);
  const state = useReviewState();
  return dueIds(saved, state, today());
}


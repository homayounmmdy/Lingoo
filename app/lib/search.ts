import {
  normalizePersianChars,
  normalizeTehMarbuta,
  removePersianDiacritics,
} from "rtl-text-tools";
import type { Idiom } from "./idioms";

/** The fields search needs; the home page sends only these to the browser. */
export type SearchItem = Pick<Idiom, "id" | "english" | "variants" | "persianEquivalents" | "literal" | "meaning" | "tags">;

export const toSearchItem = ({ id, english, variants, persianEquivalents, literal, meaning, tags }: Idiom): SearchItem => ({
  id, english, variants, persianEquivalents, literal, meaning, tags,
});

const ZWNJ = /[\u200c\u200f\u200e]/g;

/**
 * One form for every way a user might type the same thing:
 * Arabic ي/ك → Persian ی/ک, no diacritics, نیم‌فاصله as a space,
 * lowercase English, punctuation dropped, spaces collapsed.
 */
export function normalize(text: string): string {
  let t = text ?? "";
  t = normalizePersianChars(t);
  t = normalizeTehMarbuta(t);
  t = removePersianDiacritics(t);
  return t
    .replace(ZWNJ, " ")
    .replace(/[آأإ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ـ/g, "")
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Words too common to tell idioms apart. */
const STOPWORDS = new Set([
  "a", "an", "the", "of", "to", "in", "on", "at", "for", "and", "or", "is", "be",
  "ones", "one", "someone", "someones", "something", "your", "my",
  "به", "از", "را", "و", "که", "با", "در", "یک", "این", "آن", "ان", "را", "تا", "هم", "می", "کسی", "خود",
]);

const content = (words: string[]) => words.filter((w) => !STOPWORDS.has(w));

/** Edit distance (adjacent swaps count as one) with an early exit past `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows: number[][] = [Array.from({ length: b.length + 1 }, (_, j) => j)];
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(rows[i - 1][j] + 1, cur[j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        cur[j] = Math.min(cur[j], rows[i - 2][j - 2] + 1);
      }
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return max + 1;
    rows.push(cur);
  }
  return rows[a.length][b.length];
}

interface IndexedIdiom {
  idiom: SearchItem;
  primary: string[]; // english, variants, Persian equivalents
  secondary: string[]; // literal translation and meaning
  primaryWords: string[];
  words: string[];
}

export function buildIndex(idioms: SearchItem[]): IndexedIdiom[] {
  return idioms.map((idiom) => {
    const primary = [idiom.english, ...idiom.variants, ...idiom.persianEquivalents].map(normalize);
    const secondary = [idiom.literal, idiom.meaning].map(normalize);
    const split = (xs: string[]) => Array.from(new Set(content(xs.join(" ").split(" ").filter(Boolean))));
    return { idiom, primary, secondary, primaryWords: split(primary), words: split([...primary, ...secondary]) };
  });
}

/** Fraction of query words found in `words`, allowing a typo in longer words. */
function wordCoverage(queryWords: string[], words: string[]): number {
  let hit = 0;
  for (const q of queryWords) {
    const allowed = q.length >= 7 ? 2 : q.length >= 3 ? 1 : 0;
    if (words.some((w) => w.startsWith(q) || (allowed && distance(q, w, allowed) <= allowed))) hit++;
  }
  return hit / queryWords.length;
}

/**
 * Searches both ways: type an English idiom, a Persian proverb, or just
 * what you mean in Persian. Exact phrase matches rank first, then partial
 * phrases, then word matches that tolerate small typos.
 */
export function search(index: IndexedIdiom[], query: string, limit = 50): SearchItem[] {
  const q = normalize(query);
  if (!q) return [];
  const all = q.split(" ");
  const qWords = content(all).length ? content(all) : all;

  const scored: { idiom: SearchItem; score: number }[] = [];
  for (const entry of index) {
    let score = 0;
    if (entry.primary.some((p) => p === q)) score = 100;
    else if (entry.primary.some((p) => p.startsWith(q))) score = 80;
    else if (entry.primary.some((p) => p.includes(q))) score = 65;
    else if (entry.secondary.some((s) => s.includes(q))) score = 45;
    else {
      const cov = wordCoverage(qWords, entry.words);
      if (cov >= 0.6) score = 15 + cov * 15 + wordCoverage(qWords, entry.primaryWords) * 20;
    }
    if (score) scored.push({ idiom: entry.idiom, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.idiom.english.localeCompare(b.idiom.english))
    .slice(0, limit)
    .map((s) => s.idiom);
}

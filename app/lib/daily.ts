/** "Idiom of the day": the same idiom for everyone on the same UTC day. */

/** The UTC day of a date, as YYYY-MM-DD. */
export const utcDay = (date: Date): string => date.toISOString().slice(0, 10);

/** FNV-1a: a small, stable string hash. */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Picks the idiom for a UTC day. Idioms with a Persian equivalent come
 * first; the rest are used only when none has one.
 */
export function pickDaily<T extends { id: string; persianEquivalents: string[] }>(
  idioms: T[],
  day: string
): T | undefined {
  const withEquivalent = idioms.filter((i) => i.persianEquivalents.length > 0);
  const pool = (withEquivalent.length ? withEquivalent : idioms)
    .slice()
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  if (!pool.length) return undefined;
  return pool[hash(day) % pool.length];
}

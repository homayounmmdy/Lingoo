import data from "@/data/idioms.json";

export type Register = "informal" | "neutral" | "formal";

export type Tag =
  | "money" | "work" | "success-failure" | "difficulty" | "ease" | "time"
  | "emotions" | "relationships" | "communication" | "honesty" | "luck"
  | "food" | "animals" | "body" | "health" | "weather" | "everyday";

export interface Idiom {
  id: string;
  english: string;
  variants: string[];
  phonetic: string;
  persianEquivalents: string[];
  literal: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
  register: Register;
  tags: Tag[];
  reviewed: boolean;
}

export const TAG_LABELS: Record<Tag, string> = {
  money: "پول",
  work: "کار",
  "success-failure": "موفقیت و شکست",
  difficulty: "سختی",
  ease: "آسانی",
  time: "زمان",
  emotions: "احساسات",
  relationships: "روابط",
  communication: "گفت‌وگو",
  honesty: "صداقت",
  luck: "شانس",
  food: "خوراک",
  animals: "حیوانات",
  body: "بدن",
  health: "سلامت",
  weather: "هوا",
  everyday: "روزمره",
};

export const REGISTER_LABELS: Record<Register, string> = {
  informal: "محاوره‌ای",
  neutral: "عمومی",
  formal: "رسمی",
};

const idioms = (data as Idiom[])
  .slice()
  .sort((a, b) => a.english.localeCompare(b.english, "en"));

export const getAllIdioms = (): Idiom[] => idioms;

export const getIdiom = (id: string): Idiom | undefined =>
  idioms.find((i) => i.id === id);

/** Idioms that share the most tags with this one, for "related" links. */
export const getRelated = (idiom: Idiom, limit = 4): Idiom[] =>
  idioms
    .filter((i) => i.id !== idiom.id)
    .map((i) => ({ i, score: i.tags.filter((t) => idiom.tags.includes(t)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.i.english.localeCompare(b.i.english))
    .slice(0, limit)
    .map(({ i }) => i);

export const usedTags = (): Tag[] => {
  const set = new Set<Tag>();
  idioms.forEach((i) => i.tags.forEach((t) => set.add(t)));
  return (Object.keys(TAG_LABELS) as Tag[]).filter((t) => set.has(t));
};

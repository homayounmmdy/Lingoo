import type { Idiom } from "./idioms";

/** Common verbs whose past forms don't just add -ed. */
const IRREGULAR: Record<string, string> = {
  be: "be|is|are|am|was|were|been|being",
  have: "have|has|had|having",
  do: "do|does|did|done|doing",
  go: "go|goes|went|gone|going",
  get: "get|gets|got|gotten|getting",
  take: "take|takes|took|taken|taking",
  make: "make|makes|made|making",
  keep: "keep|keeps|kept|keeping",
  give: "give|gives|gave|given|giving",
  bite: "bite|bites|bit|bitten|biting",
  break: "break|breaks|broke|broken|breaking",
  hit: "hit|hits|hitting",
  let: "let|lets|letting",
  put: "put|puts|putting",
  fly: "fly|flies|flew|flown|flying",
  fall: "fall|falls|fell|fallen|falling",
  feel: "feel|feels|felt|feeling",
  see: "see|sees|saw|seen|seeing",
  come: "come|comes|came|coming",
  throw: "throw|throws|threw|thrown|throwing",
  pay: "pay|pays|paid|paying",
  tie: "tie|ties|tied|tying",
  hear: "hear|hears|heard|hearing",
  pull: "pull|pulls|pulled|pulling",
  cry: "cry|cries|cried|crying",
  bury: "bury|buries|buried|burying",
  cut: "cut|cuts|cutting",
  can: "can|could",
  will: "will|would",
};

const WORD = "[\\w'’-]+";
/** Between words: spaces, maybe a comma or dash ("like father, like son"). */
const SEP = "[\\s,;:—–]*\\s";
const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Placeholder words that stand for any words in a real sentence, and may even be left out ("hear [it] through the grapevine"). */
const OPTIONAL_PLACEHOLDER = /^(someone|something|somebody|it)$/;
/** Words that stand for any one word: a pronoun or a possessive. */
const ANY_WORD = /^(one|one's|someone's|somebody's|your|his|her|their|my)$/;

function wordPattern(word: string, i: number, last: boolean): string {
  if (word === "oneself") return "\\w+sel(?:f|ves)";
  if (ANY_WORD.test(word)) return WORD;
  if (IRREGULAR[word]) return `(?:${IRREGULAR[word]})`;
  // The first word is usually a verb: allow any ending (pull → pulled, chew → chewing).
  if (i === 0) return `${escape(word).replace(/e$/, "")}\\w*`;
  // The last word is often a noun: allow a plural (friend → friends).
  if (last) return `${escape(word)}(?:s|es)?`;
  return escape(word);
}

/**
 * A loose pattern for an idiom in a sentence: verbs may be inflected,
 * placeholders and pronouns match any word, and up to two words may sit
 * after the verb ("pulled some strings", "feel a bit blue").
 */
export function idiomPattern(phrase: string): RegExp | null {
  const words = phrase
    .toLowerCase()
    .replace(/[?!.,;:]+/g, " ")
    .replace(/^(a|an|the)\s+/, "")
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return null;

  let source = "";
  words.forEach((word, i) => {
    if (OPTIONAL_PLACEHOLDER.test(word)) {
      // "someone" may be several words ("my old friend") or missing altogether
      source += `(?:${SEP}${WORD}(?:\\s+${WORD}){0,2})?`;
      return;
    }
    const part = wordPattern(word, i, i === words.length - 1);
    if (i === 0) source += part;
    else if (i === 1) source += `(?:\\s+${WORD}){0,2}?${SEP}${part}`;
    else source += `${SEP}${part}`;
  });
  return new RegExp(`(?<![\\w-])${source}(?![\\w-])`, "i");
}

/**
 * Splits an example sentence around the idiom so it can be highlighted.
 * Returns [before, match, after]; match is "" when the idiom isn't found.
 */
export function highlight(example: string, idiom: Pick<Idiom, "english" | "variants">): [string, string, string] {
  const phrases = [idiom.english, ...idiom.variants];
  // The whole idiom first, then without its verb for unusual forms.
  const tries = [
    ...phrases,
    ...phrases.map((p) => p.split(/\s+/).slice(1).join(" ")).filter((p) => p.split(" ").length >= 2),
  ];
  for (const phrase of tries) {
    const m = idiomPattern(phrase)?.exec(example);
    if (m) return [example.slice(0, m.index), m[0], example.slice(m.index + m[0].length)];
  }
  return [example, "", ""];
}

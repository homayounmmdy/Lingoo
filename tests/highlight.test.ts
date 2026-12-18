import { describe, expect, it } from "vitest";
import { highlight } from "@/app/lib/highlight";
import { getAllIdioms, getIdiom } from "@/app/lib/idioms";

const match = (id: string) => {
  const idiom = getIdiom(id);
  if (!idiom) throw new Error(`no idiom ${id}`);
  return highlight(idiom.example, idiom)[1];
};

describe("highlight", () => {
  it("finds inflected and split idioms", () => {
    expect(match("bite-off-more-than-one-can-chew")).toBe("bit off more than I could chew");
    expect(match("cat-got-your-tongue")).toBe("Cat got your tongue");
    expect(match("fair-weather-friend")).toBe("fair-weather friends");
    expect(match("feel-blue")).toBe("feel a bit blue");
    expect(match("hear-it-through-the-grapevine")).toBe("heard through the grapevine");
    expect(match("pull-strings")).toBe("pulled some strings");
  });

  it("keeps the sentence intact around the match", () => {
    const idiom = getIdiom("pull-strings")!;
    expect(highlight(idiom.example, idiom).join("")).toBe(idiom.example);
  });

  it("handles commas inside the idiom", () => {
    expect(highlight("No pain, no gain.", { english: "no pain, no gain", variants: [] })[1]).toBe("No pain, no gain");
  });

  it("returns the whole sentence when the idiom isn't there", () => {
    expect(highlight("Nothing to see here.", { english: "piece of cake", variants: [] })).toEqual(["Nothing to see here.", "", ""]);
  });

  it("highlights every example in the data", () => {
    const missing = getAllIdioms().filter((i) => !highlight(i.example, i)[1]).map((i) => i.id);
    expect(missing).toEqual([]);
  });
});

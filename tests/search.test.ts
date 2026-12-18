import { describe, expect, it } from "vitest";
import { getAllIdioms } from "@/app/lib/idioms";
import { buildIndex, normalize, search, toSearchItem } from "@/app/lib/search";

const index = buildIndex(getAllIdioms().map(toSearchItem));
const ids = (query: string, limit = 10) => search(index, query, limit).map((i) => i.id);
const englishOf = (query: string, limit = 10) => search(index, query, limit).map((i) => i.english);

describe("search", () => {
  it("finds the English idiom from a Persian proverb", () => {
    expect(englishOf("دیگ به دیگ")[0]).toBe("the pot calling the kettle black");
  });

  it("tolerates typos in English", () => {
    expect(englishOf("peice of cake")[0]).toBe("piece of cake");
    expect(englishOf("break the ise")[0]).toBe("break the ice");
  });

  it("finds easy idioms from «مثل اب خوردن» typed without آ", () => {
    const top = englishOf("مثل اب خوردن", 4);
    expect(top).toEqual(expect.arrayContaining(["piece of cake", "easy as pie", "a walk in the park"]));
    expect(englishOf("مثل اب خوردن")).toEqual(englishOf("مثل آب خوردن"));
  });

  it("treats Arabic ي and ك like Persian ی and ک", () => {
    expect(ids("كار از محكم‌كاري عيب نمي‌كند")).toEqual(ids("کار از محکم‌کاری عیب نمی‌کند"));
    expect(ids("يك")).toEqual(ids("یک"));
    expect(normalize("كتاب يك")).toBe(normalize("کتاب یک"));
  });

  it("treats a zero-width non-joiner like a space", () => {
    expect(normalize("می‌گه")).toBe(normalize("می گه"));
    expect(ids("دیگ به دیگ می‌گه روت سیاه")).toEqual(ids("دیگ به دیگ می گه روت سیاه"));
  });

  it("returns nothing for an empty query", () => {
    expect(search(index, "")).toEqual([]);
    expect(search(index, "   ")).toEqual([]);
    expect(search(index, "\u200c")).toEqual([]);
  });

  it("respects the limit", () => {
    expect(search(index, "a", 3).length).toBeLessThanOrEqual(3);
  });
});

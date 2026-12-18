import { describe, expect, it } from "vitest";
import { parseSaved } from "@/app/lib/store";

describe("saved list storage", () => {
  it("reads ids and survives anything broken or missing", () => {
    expect(parseSaved(null)).toEqual([]);
    expect(parseSaved("")).toEqual([]);
    expect(parseSaved("{oops")).toEqual([]);
    expect(parseSaved('{"a":1}')).toEqual([]);
    expect(parseSaved('["a", 3, null, "b", "a"]')).toEqual(["a", "b"]);
  });
});

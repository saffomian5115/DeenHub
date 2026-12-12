import { describe, expect, test } from "vitest";
import { ayahKey, hadithKey, nameKey, parseKey } from "../src/lib/keys.js";

describe("bookmark keys", () => {
  test("keys banana", () => {
    expect(ayahKey(2, 255)).toBe("2:255");
    expect(hadithKey("bukhari", 12.2)).toBe("bukhari:12.2");
    expect(nameKey(5)).toBe("5");
  });
  test("sahi keys parse hoti hain", () => {
    expect(parseKey("ayah", "2:255")).toEqual({ surah: 2, ayah: 255 });
    expect(parseKey("hadith", "bukhari:1")).toEqual({ book: "bukhari", number: 1 });
    expect(parseKey("hadith", "muslim:12.2")).toEqual({ book: "muslim", number: 12.2 });
    expect(parseKey("name", "99")).toEqual({ number: 99 });
  });
  test("ghalat keys reject hoti hain", () => {
    expect(parseKey("ayah", "2")).toBeNull();
    expect(parseKey("ayah", "1000:1")).toBeNull();
    expect(parseKey("hadith", "unknown:1")).toBeNull();
    expect(parseKey("hadith", "bukhari:abc")).toBeNull();
    expect(parseKey("name", "1000")).toBeNull();
    expect(parseKey("other", "1")).toBeNull();
    expect(parseKey("ayah", { $ne: null })).toBeNull();
    expect(parseKey("ayah", undefined)).toBeNull();
  });
});

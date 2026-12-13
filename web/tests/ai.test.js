import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanPlan, understandQuery } from "../src/lib/ai.js";
import { highlightRegex } from "../src/lib/normalize.js";
import { buildAiFilter } from "../src/lib/search.js";

const matches = (doc, filter) =>
  Object.entries(filter).every(([key, value]) => {
    if (key === "$and") return value.every((f) => matches(doc, f));
    if (key === "$or") return value.some((f) => matches(doc, f));
    if (key === "$nor") return !value.some((f) => matches(doc, f));
    return value.test(doc[key] ?? "");
  });

const RAW = { intent: "search", concepts: [{ urdu: ["غم"], english: ["grief"] }] };
const reply = (data) => ({ ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify(data) }] } }] }) });

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("cleanPlan", () => {
  test("ghalat values hata di jati hain", () => {
    const plan = cleanPlan({ ...RAW, type: "x", book: "abc", surah: 500 });
    expect(plan).toMatchObject({ type: "all", book: "", surah: 0 });
  });
  test("bekaar jawab par null", () => {
    expect(cleanPlan(null)).toBeNull();
    expect(cleanPlan({ concepts: "abc" })).toBeNull();
  });
});

describe("buildAiFilter", () => {
  test("synonyms me se koi bhi; lafz ke andar match nahi", () => {
    const filter = buildAiFilter(cleanPlan(RAW));
    expect(matches({ searchUr: "انہیں غم نہ ہو گا" }, filter)).toBe(true);
    expect(matches({ searchUr: "پیغمبر" }, filter)).toBe(false);
  });
  test("do concepts: strict me dono, loose me koi aik; exclude hamesha", () => {
    const plan = cleanPlan({ concepts: [{ english: ["patien"] }, { english: ["prayer"] }], exclude: { english: ["war"] } });
    const doc = { searchEn: "be patient" };
    expect(matches(doc, buildAiFilter(plan))).toBe(false);
    expect(matches(doc, buildAiFilter(plan, true))).toBe(true);
    expect(matches({ searchEn: "patient in war" }, buildAiFilter(plan, true))).toBe(false);
  });
});

test("highlight: lafzon ki list, harakat ke saath", () => {
  expect("Patience, then صَبْر".match(highlightRegex(["patien", "صبر"]))).toHaveLength(2);
});

describe("understandQuery", () => {
  test("key na ho to API call nahi", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    expect(await understandQuery("sabar")).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });
  test("cache: aik query aik hi call", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    const fetch = vi.fn(async () => reply(RAW));
    vi.stubGlobal("fetch", fetch);
    await understandQuery("gham door karna");
    expect(await understandQuery("Gham  door karna")).not.toBeNull();
    expect(fetch).toHaveBeenCalledTimes(1);
  });
  test("limit khatam (429) par null, agli baar phir try", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch = vi.fn(async () => ({ ok: false, status: 429, text: async () => "quota" }));
    vi.stubGlobal("fetch", fetch);
    expect(await understandQuery("rizq ki dua")).toBeNull();
    await understandQuery("rizq ki dua");
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

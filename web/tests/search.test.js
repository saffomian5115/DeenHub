import { describe, expect, test } from "vitest";
import { buildSearch } from "../src/lib/normalize.js";
import { buildFilter, parseQuery, wordRegex } from "../src/lib/search.js";

// MongoDB ke filter ko chhote documents pe chala kar dekhne wala nakli matcher (sirf $and, $or, regex)
const matches = (doc, filter) =>
  Object.entries(filter).every(([key, value]) => {
    if (key === "$and") return value.every((f) => matches(doc, f));
    if (key === "$or") return value.some((f) => matches(doc, f));
    return value.test(doc[key] ?? "");
  });
const doc = (fields) => ({ ...fields, ...buildSearch(fields) });
const find = (docs, query) => docs.filter((d) => matches(d, buildFilter(parseQuery(query))));

const AYAHS = [
  doc({ arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", urdu: "بے شک اللہ صبر کرنے والوں کے ساتھ ہے", english: "Indeed, Allah is with the patient." }),
  doc({ arabic: "الرَّحْمَٰنِ الرَّحِيمِ", urdu: "نہایت مہربان", english: "The Entirely Merciful, the Especially Merciful" }),
  doc({ arabic: "وَخُلِقَ الْإِنسَانُ ضَعِيفًا", urdu: "انسان کمزور پیدا کیا گیا", english: "And man was created weak." }),
  doc({ arabic: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", urdu: "انسان خسارے میں ہے", english: "Indeed, mankind is in loss, human beings fail." }),
];

describe("parseQuery", () => {
  test("Arabic script pehchani jati hai aur harakat hat jate hain", () => {
    expect(parseQuery("الرَّحْمَٰن")).toMatchObject({ arabic: true, words: ["الرحمن"], ref: null });
  });
  test("English query", () => {
    expect(parseQuery("  Patient Mercy ")).toMatchObject({ arabic: false, words: ["patient", "mercy"] });
  });
  test("lambi query kati jati hai: 100 characters aur 6 lafz", () => {
    expect(parseQuery("a".repeat(500)).raw).toHaveLength(100);
    expect(parseQuery("a b c d e f g h").words).toHaveLength(6);
  });
  test("ayah ka reference", () => {
    expect(parseQuery("2:255").ref).toEqual({ type: "ayah", surah: 2, ayah: 255 });
    expect(parseQuery(" 36 : 1 ").ref).toEqual({ type: "ayah", surah: 36, ayah: 1 });
  });
  test("hadith ka reference", () => {
    expect(parseQuery("bukhari 1").ref).toEqual({ type: "hadith", book: "bukhari", number: 1 });
    expect(parseQuery("Muslim:12.5").ref).toEqual({ type: "hadith", book: "muslim", number: 12.5 });
  });
  test("reference jaisa magar reference nahi", () => {
    expect(parseQuery("unknownbook 1").ref).toBeNull();
    expect(parseQuery("2:255:1").ref).toBeNull();
    expect(parseQuery("1000:1").words).toEqual(["1000", "1"]);
    expect(parseQuery("patience 5").ref).toBeNull();
  });
  test("khali, sirf nishan, aur nil input", () => {
    expect(parseQuery("").words).toEqual([]);
    expect(parseQuery("(.*+?)").words).toEqual([]);
    expect(parseQuery().words).toEqual([]);
  });
});

describe("wordRegex", () => {
  test("English me lafz ke shuru se match, beech se nahi", () => {
    const re = wordRegex("man", false);
    expect(re.test("man was created")).toBe(true);
    expect(re.test("the man")).toBe(true);
    expect(re.test("human beings")).toBe(false);
  });
  test("Arabic me kisi bhi jagah se match (al- lagay lafz ke liye)", () => {
    expect(wordRegex("صبر", true).test("والصبر")).toBe(true);
  });
  test("special characters search ko kharab nahi karte", () => {
    expect(() => wordRegex("a(b", false)).not.toThrow();
    expect(wordRegex("a.c", false).test("abc")).toBe(false);
  });
});

describe("buildFilter ko documents pe chala kar", () => {
  test("English: lafz mil jata hai", () => {
    expect(find(AYAHS, "patient")).toHaveLength(1);
    expect(find(AYAHS, "merciful")).toHaveLength(1);
  });
  test("English: sab lafz hone chahiye (AND)", () => {
    expect(find(AYAHS, "indeed patient")).toHaveLength(1);
    expect(find(AYAHS, "indeed merciful")).toHaveLength(0);
  });
  test("English: lafz ke shuru se match ('man' se 'mankind' milta hai), beech se nahi ('human')", () => {
    expect(find(AYAHS, "man")).toHaveLength(2); // "man was created" aur "mankind"
    expect(find([doc({ english: "human beings" })], "man")).toHaveLength(0);
  });
  test("Arabic: harakat ke baghair aur 'al' ke saath bhi mil jata hai", () => {
    expect(find(AYAHS, "الصابرين")).toHaveLength(1);
    expect(find(AYAHS, "رحمن")).toHaveLength(1);
  });
  test("Urdu: Urdu tarjume me milta hai, Urdu ی/ي farq ke baghair", () => {
    expect(find(AYAHS, "صبر")).toHaveLength(1);
    expect(find(AYAHS, "مهربان")).toHaveLength(1);
    expect(find(AYAHS, "انسان")).toHaveLength(2);
  });
  test("koi match nahi to khali", () => {
    expect(find(AYAHS, "zzzzqq")).toHaveLength(0);
    expect(find(AYAHS, "ظظظظ")).toHaveLength(0);
  });
});

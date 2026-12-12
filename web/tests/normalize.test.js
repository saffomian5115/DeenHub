import { describe, expect, test } from "vitest";
import { buildSearch, escapeRegex, highlightRegex, isArabicScript, normalizeAr, normalizeEn, normalizeQuery } from "../src/lib/normalize.js";

describe("normalizeAr (Arabic aur Urdu)", () => {
  test("zer, zabar, pesh aur shadda hat jate hain", () => {
    expect(normalizeAr("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ")).toBe("بسم الله الرحمن الرحيم");
  });
  test("alif ki shaklein aik ho jati hain", () => {
    expect(normalizeAr("ٱللَّهُ")).toBe("الله");
    expect(normalizeAr("إِنَّ الْأَعْمَالَ")).toBe("ان الاعمال");
  });
  test("Urdu aur Arabic ke harf barabar ho jate hain (ی/ي, ک/ك, ہ/ه)", () => {
    expect(normalizeAr("اللہ")).toBe(normalizeAr("الله"));
    expect(normalizeAr("مہربان")).toBe(normalizeAr("مهربان"));
    expect(normalizeAr("کتاب")).toBe(normalizeAr("كتاب"));
    expect(normalizeAr("نیت")).toBe(normalizeAr("نيت"));
  });
  test("tatweel aur punctuation saaf, khali text khali", () => {
    expect(normalizeAr("اللـــه، الرحمن!")).toBe("الله الرحمن");
    expect(normalizeAr("")).toBe("");
    expect(normalizeAr()).toBe("");
  });
});

describe("normalizeEn", () => {
  test("chhota harf, apostrophe aur dash hat jate hain", () => {
    expect(normalizeEn("Al-Mu'min")).toBe("al mumin");
    expect(normalizeEn("The Most  Gracious!")).toBe("the most gracious");
  });
  test("accent wale harf saadey ho jate hain", () => {
    expect(normalizeEn("Ismā’īl")).toBe("ismail");
  });
  test("khali text khali", () => {
    expect(normalizeEn("   ")).toBe("");
  });
});

describe("zaban ki pehchan", () => {
  test("isArabicScript", () => {
    expect(isArabicScript("صبر")).toBe(true);
    expect(isArabicScript("patience")).toBe(false);
    expect(isArabicScript("2:255")).toBe(false);
  });
  test("normalizeQuery sahi function chunta hai", () => {
    expect(normalizeQuery("الرَّحْمَٰن")).toBe("الرحمن");
    expect(normalizeQuery("Ar-Rahman")).toBe("ar rahman");
  });
});

describe("buildSearch", () => {
  test("teeno search fields banti hain, roman English me jata hai", () => {
    expect(buildSearch({ arabic: "الرَّحْمَٰنُ", urdu: "نہایت مہربان", english: "The Most Gracious", roman: "Ar-Rahman" })).toEqual({
      searchAr: "الرحمن",
      searchUr: "نهايت مهربان",
      searchEn: "ar rahman the most gracious",
    });
  });
  test("khali input pe khali fields", () => {
    expect(buildSearch({})).toEqual({ searchAr: "", searchUr: "", searchEn: "" });
  });
});

describe("escapeRegex", () => {
  test("special characters escape ho jate hain", () => {
    expect(escapeRegex("a.b*c(d)")).toBe("a\\.b\\*c\\(d\\)");
    expect(new RegExp(escapeRegex("(.*+?)")).test("(.*+?)")).toBe(true);
  });
});

describe("highlightRegex", () => {
  const pick = (text, query) => text.split(highlightRegex(query)).filter((_, i) => i % 2);

  test("khali query pe null", () => {
    expect(highlightRegex("")).toBeNull();
    expect(highlightRegex("  !! ")).toBeNull();
  });
  test("harakat wale asal text me bina harakat ki query milti hai", () => {
    expect(pick("بِسْمِ ٱللَّهِ الرَّحْمَٰنِ", "الله")).toEqual(["ٱللَّهِ"]);
    expect(pick("إِنَّ الْأَعْمَالَ بِالنِّيَّاتِ", "الاعمال")).toEqual(["الْأَعْمَالَ"]);
  });
  test("Urdu ی aur Arabic ي aik hi samjhe jate hain", () => {
    expect(pick("نیت", "نيت")).toEqual(["نیت"]);
  });
  test("English me apostrophe wale naam bina apostrophe ke milte hain", () => {
    expect(pick("Al-Mu'min the Patient", "mumin")).toEqual(["Mu'min"]);
  });
  test("English me bara chhota harf farq nahi karta", () => {
    expect(pick("Deeds are judged by Intentions", "intentions")).toEqual(["Intentions"]);
  });
  test("lafz ke beech ke dusre harf pe match nahi aata", () => {
    expect(pick("patience and prayer", "xyz")).toEqual([]);
  });
});

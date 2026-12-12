// Quran, Hadith aur 99 Names me search. Search page isi ko use karta hai.
import { connectDB } from "./db.js";
import { BOOKS, getBook } from "./books.js";
import { escapeRegex, isArabicScript, normalizeAr, normalizeEn } from "./normalize.js";
import Ayah from "../models/Ayah.js";
import Hadith from "../models/Hadith.js";
import Name from "../models/Name.js";
import Surah from "../models/Surah.js";

export const SEARCH_TYPES = ["all", "quran", "hadith", "names"];
const MAX_LENGTH = 100;
const MAX_WORDS = 6;
const PER_PAGE = 10; // aik type chuno to
const PER_SECTION = 5; // "All" me har type ke itne
const HIDE = "-_id -searchAr -searchUr -searchEn";

/**
 * Query ko samajhna. Arabic script (Arabic ya Urdu) ho to harakat ke baghair dhoondta hai.
 * "2:255" ayah ka reference hai aur "bukhari 1" hadith ka reference.
 */
export function parseQuery(query = "") {
  const raw = String(query).trim().slice(0, MAX_LENGTH);
  const arabic = isArabicScript(raw);
  const words = (arabic ? normalizeAr(raw) : normalizeEn(raw)).split(" ").filter(Boolean).slice(0, MAX_WORDS);

  let ref = null;
  const ayah = raw.match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
  const hadith = raw.toLowerCase().match(/^([a-z]+)\s*[: ]\s*(\d{1,5}(?:\.\d{1,2})?)$/);
  if (ayah) ref = { type: "ayah", surah: Number(ayah[1]), ayah: Number(ayah[2]) };
  else if (hadith && getBook(hadith[1])) ref = { type: "hadith", book: hadith[1], number: Number(hadith[2]) };

  return { raw, arabic, words, ref };
}

/** Har lafz sab se pehle ya beech me aana chahiye. English me lafz ke shuru se match hota hai ("man" se "human" nahi). */
export function wordRegex(word, arabic) {
  return new RegExp(arabic ? escapeRegex(word) : `(^| )${escapeRegex(word)}`);
}

/** MongoDB filter: sab lafz maujood hon. Arabic script me Arabic aur Urdu dono fields dekhe jate hain. */
export function buildFilter({ words, arabic }) {
  const fields = arabic ? ["searchAr", "searchUr"] : ["searchEn"];
  return {
    $and: words.map((word) => {
      const regex = wordRegex(word, arabic);
      return fields.length === 1 ? { [fields[0]]: regex } : { $or: fields.map((field) => ({ [field]: regex })) };
    }),
  };
}

const bookOrder = { $indexOfArray: [BOOKS.map((b) => b.slug), "$book"] };

/**
 * @param {{ q?: string, type?: string, book?: string, page?: number }} options
 * @returns sections: { quran, hadith, names } ya null jis type ko chuna nahi gaya
 */
export async function runSearch({ q = "", type = "all", book = "", page = 1 } = {}) {
  const parsed = parseQuery(q);
  const kind = SEARCH_TYPES.includes(type) ? type : "all";
  const bookSlug = getBook(book) ? book : "";
  const limit = kind === "all" ? PER_SECTION : PER_PAGE;
  const skip = kind === "all" ? 0 : (Math.max(1, page) - 1) * limit;
  const result = { parsed, type: kind, book: bookSlug, limit, exact: null, sections: { quran: null, hadith: null, names: null }, ms: 0 };
  if (!parsed.words.length) return result;

  const started = performance.now();
  await connectDB();
  const filter = buildFilter(parsed);
  const want = (name) => kind === "all" || kind === name;

  const quran = async () => {
    const [total, items] = await Promise.all([
      Ayah.countDocuments(filter),
      Ayah.find(filter).sort({ surah: 1, ayah: 1 }).skip(skip).limit(limit).select(HIDE).lean(),
    ]);
    const surahs = items.length ? await Surah.find({ number: { $in: [...new Set(items.map((a) => a.surah))] } }).lean() : [];
    return { total, items, surahNames: new Map(surahs.map((s) => [s.number, s.nameEnglish])) };
  };

  const hadith = async () => {
    const match = bookSlug ? { $and: [...filter.$and, { book: bookSlug }] } : filter;
    const [total, items] = await Promise.all([
      Hadith.countDocuments(match),
      Hadith.aggregate([
        { $match: match },
        { $addFields: { _order: bookOrder } },
        { $sort: { _order: 1, number: 1 } },
        { $skip: skip },
        { $limit: limit },
        { $project: { _id: 0, _order: 0, searchAr: 0, searchUr: 0, searchEn: 0 } },
      ]),
    ]);
    return { total, items };
  };

  const names = async () => {
    const [total, items] = await Promise.all([
      Name.countDocuments(filter),
      Name.find(filter).sort({ number: 1 }).skip(skip).limit(limit).select(HIDE).lean(),
    ]);
    return { total, items };
  };

  const exact = async () => {
    const { ref } = parsed;
    if (!ref) return null;
    if (ref.type === "ayah") {
      const ayah = await Ayah.findOne({ surah: ref.surah, ayah: ref.ayah }).select(HIDE).lean();
      const surah = ayah ? await Surah.findOne({ number: ref.surah }).lean() : null;
      return ayah ? { type: "ayah", item: ayah, surahName: surah?.nameEnglish ?? "" } : null;
    }
    const item = await Hadith.findOne({ book: ref.book, number: ref.number }).select(HIDE).lean();
    return item ? { type: "hadith", item } : null;
  };

  // "2:255" ya "bukhari 1" jaisa reference ho to sirf wahi ayah / hadith dikhao, lafzon me mat dhoondo
  if (parsed.ref) {
    result.exact = await exact();
    result.ms = Math.round(performance.now() - started);
    return result;
  }

  const [exactResult, quranResult, hadithResult, namesResult] = await Promise.all([
    exact(),
    want("quran") ? quran() : null,
    want("hadith") ? hadith() : null,
    want("names") ? names() : null,
  ]);

  result.exact = exactResult;
  result.sections = { quran: quranResult, hadith: hadithResult, names: namesResult };
  result.ms = Math.round(performance.now() - started);
  return result;
}

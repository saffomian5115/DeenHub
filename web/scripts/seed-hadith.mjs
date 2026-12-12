// 5 Hadith books ko database me dalta hai (Arabic + Urdu + English, chapters aur grades ke saath).
// Data pehli baar internet se aata hai (kul ~90 MB), node_modules/.cache me save hota hai, baad me offline chalta hai.
// Chalane ka tareeqa:  npm run seed:hadith
// Sirf data check karna ho (database ke baghair):  node scripts/seed-hadith.mjs --check
// Dhyan: dobara chalane se admin panel me ki gayi tabdeeliyan overwrite ho jayengi.
import fs from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db.js";
import { buildSearch } from "../src/lib/normalize.js";
import { BOOKS } from "../src/lib/books.js";
import Book from "../src/models/Book.js";
import Chapter from "../src/models/Chapter.js";
import Hadith from "../src/models/Hadith.js";

const BASE = "https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions";
const CACHE = path.join(import.meta.dirname, "..", "node_modules", ".cache", "deenhub-hadith");
const LANGS = { arabic: "ara", urdu: "urd", english: "eng" };
const BATCH = 1000;

async function load(lang, slug) {
  const name = `${lang}-${slug}.json`;
  const file = path.join(CACHE, name);
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {}

  console.log(`Download ho raha hai: ${name}`);
  const res = await fetch(`${BASE}/${name}`);
  if (!res.ok) throw new Error(`${name} download nahi hua (HTTP ${res.status}). Internet check karo.`);
  const text = await res.text();
  const data = JSON.parse(text);
  await fs.mkdir(CACHE, { recursive: true });
  await fs.writeFile(file, text);
  return data;
}

/**
 * Hadith ka chapter. Data me `reference.book` aur `section_details` dono hain aur kabhi kabhi aapas me
 * match nahi karte (reference.book = 0 bhi aata hai), is liye dono ko mila kar faisla hota hai.
 */
function chapterFinder(sectionDetails) {
  const ranges = Object.entries(sectionDetails)
    .map(([id, d]) => ({ id: Number(id), first: d.hadithnumber_first, last: d.hadithnumber_last }))
    .filter((r) => typeof r.first === "number" && typeof r.last === "number" && !(r.first === 0 && r.last === 0));

  return (number, referenceBook) => {
    const hits = ranges.filter((r) => r.first <= number && number <= r.last);
    if (hits.some((r) => r.id === referenceBook)) return referenceBook;
    if (hits.length === 1) return hits[0].id;
    if (hits.length > 1) return hits.reduce((a, b) => (b.last - b.first < a.last - a.first ? b : a)).id; // sab se tang range
    return null;
  };
}

async function buildBook(book) {
  const editions = {};
  for (const [field, code] of Object.entries(LANGS)) editions[field] = await load(code, book.slug);

  const byNumber = new Map();
  for (const [field, edition] of Object.entries(editions)) {
    for (const h of edition.hadiths) {
      const row = byNumber.get(h.hadithnumber) ?? { number: h.hadithnumber, arabic: "", urdu: "", english: "", grades: [], referenceBook: 0 };
      row[field] = (h.text ?? "").trim();
      if (field === "english") {
        row.grades = (h.grades ?? []).filter((g) => g?.name && g?.grade).map(({ name, grade }) => ({ name, grade }));
        row.referenceBook = h.reference?.book ?? 0;
      } else if (!row.referenceBook) {
        row.referenceBook = h.reference?.book ?? 0;
      }
      byNumber.set(h.hadithnumber, row);
    }
  }

  const sourceCount = byNumber.size;
  const all = [...byNumber.values()].sort((a, b) => a.number - b.number);
  const rows = all.filter((r) => r.arabic || r.urdu || r.english); // teeno zubanon me khali record bekaar hai

  const metadata = editions.english.metadata;
  const find = chapterFinder(metadata.section_details ?? {});
  const names = metadata.sections ?? {};
  const validChapter = (id) => id !== null && id !== undefined && (id > 0 || Boolean(names[id]));

  let previous = null;
  let carried = 0;
  for (const r of rows) {
    let chapter = find(r.number, r.referenceBook);
    if (!validChapter(chapter)) chapter = validChapter(r.referenceBook) ? r.referenceBook : null;
    if (!validChapter(chapter)) {
      chapter = previous ?? 1; // pichle hadith wala chapter
      carried++;
    }
    r.chapter = chapter;
    previous = chapter;
  }

  const chapters = new Map();
  for (const r of rows) {
    const c = chapters.get(r.chapter) ?? { book: book.slug, number: r.chapter, nameEnglish: names[r.chapter] ?? "", firstHadith: r.number, lastHadith: r.number };
    c.firstHadith = Math.min(c.firstHadith, r.number);
    c.lastHadith = Math.max(c.lastHadith, r.number);
    chapters.set(r.chapter, c);
  }

  const hadith = rows.map((r) => ({
    book: book.slug,
    chapter: r.chapter,
    number: r.number,
    arabic: r.arabic,
    urdu: r.urdu,
    english: r.english,
    grades: r.grades,
    ...buildSearch(r),
  }));

  const missing = (f) => hadith.filter((h) => !h[f]).length;
  return {
    book,
    hadith,
    chapters: [...chapters.values()].sort((a, b) => a.number - b.number),
    stats: { sourceCount, skipped: sourceCount - hadith.length, imported: hadith.length, carried, chapters: chapters.size, noArabic: missing("arabic"), noUrdu: missing("urdu"), noEnglish: missing("english"), graded: hadith.filter((h) => h.grades.length).length },
  };
}

async function writeInBatches(model, docs, filterOf) {
  for (let i = 0; i < docs.length; i += BATCH) {
    await model.bulkWrite(
      docs.slice(i, i + BATCH).map((d) => ({ updateOne: { filter: filterOf(d), update: { $set: d }, upsert: true } })),
      { ordered: false }
    );
  }
}

const checkOnly = process.argv.includes("--check");

try {
  const built = [];
  for (const book of BOOKS) {
    const result = await buildBook(book);
    built.push(result);
    console.log(`${book.name}: ${result.stats.imported} hadith, ${result.stats.chapters} chapters`);
  }

  console.log("\n| Book | In source | Skipped (empty in all languages) | Imported | Chapters | No Arabic | No Urdu | No English | With grades | Chapter guessed |");
  console.log("|---|---|---|---|---|---|---|---|---|---|");
  for (const { book, stats: s } of built) {
    console.log(`| ${book.name} | ${s.sourceCount} | ${s.skipped} | ${s.imported} | ${s.chapters} | ${s.noArabic} | ${s.noUrdu} | ${s.noEnglish} | ${s.graded} | ${s.carried} |`);
  }

  if (checkOnly) {
    console.log("\nCheck theek hai (database me kuch nahi dala).");
  } else {
    await connectDB();
    await Promise.all([Book.init(), Chapter.init(), Hadith.init()]);
    for (const { book, hadith, chapters, stats } of built) {
      await writeInBatches(Hadith, hadith, (d) => ({ book: d.book, number: d.number }));
      await writeInBatches(Chapter, chapters, (d) => ({ book: d.book, number: d.number }));
      await Book.updateOne(
        { slug: book.slug },
        { $set: { slug: book.slug, name: book.name, nameArabic: book.nameArabic, nameUrdu: book.nameUrdu, order: book.order, hadithCount: stats.imported } },
        { upsert: true }
      );
      console.log(`Database me gaya: ${book.name}`);
    }

    const problems = [];
    for (const { book, stats } of built) {
      const count = await Hadith.countDocuments({ book: book.slug });
      if (count !== stats.imported) problems.push(`${book.name}: database me ${count}, hona chahiye ${stats.imported}`);
    }
    if (problems.length) throw new Error(`Counts match nahi karte:\n- ${problems.join("\n- ")}`);
    console.log("Done: har book ke counts database me sahi hain.");
  }
} catch (error) {
  console.error("Error:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

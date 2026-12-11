// Quran ko database me dalta hai: 114 Surahs aur 6236 Ayahs (Arabic + Urdu + English).
// Data pehli baar internet se aata hai aur data/quran/ me save ho jata hai, baad me offline chalta hai.
// Chalane ka tareeqa:  npm run seed:quran
// Sirf data check karna ho (database ke baghair):  node scripts/seed-quran.mjs --check
// Dhyan: dobara chalane se admin panel me ki gayi translation ki tabdeeliyan overwrite ho jayengi.
import fs from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db.js";
import { buildSearch } from "../src/lib/normalize.js";
import Surah from "../src/models/Surah.js";
import Ayah from "../src/models/Ayah.js";

const BASE = "https://raw.githubusercontent.com/fawazahmed0/quran-api/1";
const CACHE = path.join(import.meta.dirname, "..", "data", "quran");
const FILES = {
  arabic: { name: "ara-quranuthmanienc.json", url: `${BASE}/editions/ara-quranuthmanienc.json` }, // Uthmani
  urdu: { name: "urd-fatehmuhammadja.json", url: `${BASE}/editions/urd-fatehmuhammadja.json` }, // Fateh Muhammad Jalandhry
  english: { name: "eng-ummmuhammad.json", url: `${BASE}/editions/eng-ummmuhammad.json` }, // Saheeh International
  info: { name: "info.json", url: `${BASE}/info.json` },
};
const TOTAL_SURAHS = 114;
const TOTAL_AYAHS = 6236;

async function load({ name, url }) {
  const file = path.join(CACHE, name);
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {}

  console.log(`Download ho raha hai: ${name}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name} download nahi hua (HTTP ${res.status}). Internet check karo.`);
  const text = await res.text();
  const data = JSON.parse(text);
  await fs.mkdir(CACHE, { recursive: true });
  await fs.writeFile(file, text);
  return data;
}

function build(arabic, urdu, english, info) {
  const key = (v) => `${v.chapter}:${v.verse}`;
  const urduBy = new Map(urdu.quran.map((v) => [key(v), v.text.trim()]));
  const englishBy = new Map(english.quran.map((v) => [key(v), v.text.trim()]));

  const ayahs = arabic.quran.map((v) => {
    const row = { surah: v.chapter, ayah: v.verse, arabic: v.text.trim(), urdu: urduBy.get(key(v)) ?? "", english: englishBy.get(key(v)) ?? "" };
    return { ...row, ...buildSearch(row) };
  });

  const counts = new Map();
  ayahs.forEach((a) => counts.set(a.surah, (counts.get(a.surah) ?? 0) + 1));

  const surahs = info.chapters.map((c) => ({
    number: c.chapter,
    nameArabic: c.arabicname,
    nameEnglish: c.name,
    meaningEnglish: c.englishname,
    revelation: c.revelation,
    ayahCount: counts.get(c.chapter) ?? 0,
  }));

  return { surahs, ayahs, expected: new Map(info.chapters.map((c) => [c.chapter, c.verses.length])) };
}

function verify({ surahs, ayahs, expected }) {
  const problems = [];
  if (surahs.length !== TOTAL_SURAHS) problems.push(`Surahs ${surahs.length}, chahiye ${TOTAL_SURAHS}`);
  if (ayahs.length !== TOTAL_AYAHS) problems.push(`Ayahs ${ayahs.length}, chahiye ${TOTAL_AYAHS}`);
  surahs.forEach((s) => {
    if (s.ayahCount !== expected.get(s.number)) problems.push(`Surah ${s.number}: ${s.ayahCount} ayahs, chahiye ${expected.get(s.number)}`);
  });
  const missing = (field) => ayahs.filter((a) => !a[field]).length;
  console.log(`Surahs: ${surahs.length}, Ayahs: ${ayahs.length}`);
  console.log(`Khali text: Arabic ${missing("arabic")}, Urdu ${missing("urdu")}, English ${missing("english")}`);
  if (missing("arabic")) problems.push("Kuch Arabic ayahs khali hain");
  return problems;
}

try {
  const [arabic, urdu, english, info] = await Promise.all(Object.values(FILES).map(load));
  const data = build(arabic, urdu, english, info);

  const problems = verify(data);
  if (problems.length) throw new Error(`Data theek nahi:\n- ${problems.join("\n- ")}`);

  if (process.argv.includes("--check")) {
    console.log("Check theek hai (database me kuch nahi dala).");
  } else {
    await connectDB();
    await Promise.all([Surah.init(), Ayah.init()]);
    await Surah.bulkWrite(data.surahs.map((s) => ({ updateOne: { filter: { number: s.number }, update: { $set: s }, upsert: true } })));
    await Ayah.bulkWrite(
      data.ayahs.map((a) => ({ updateOne: { filter: { surah: a.surah, ayah: a.ayah }, update: { $set: a }, upsert: true } })),
      { ordered: false }
    );

    const [surahCount, ayahCount] = await Promise.all([Surah.countDocuments(), Ayah.countDocuments()]);
    console.log(`Database me: ${surahCount} Surahs, ${ayahCount} Ayahs`);
    if (surahCount !== TOTAL_SURAHS || ayahCount !== TOTAL_AYAHS) throw new Error("Counts match nahi karte (114 aur 6236 chahiye). Database me purana ya adhoora data to nahi?");
    console.log("Done: counts sahi hain (114 Surahs, 6236 Ayahs).");
  }
} catch (error) {
  console.error("Error:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

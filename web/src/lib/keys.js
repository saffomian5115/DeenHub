// Bookmark ki pakki pehchan (database dobara seed ho to bhi nahi badalti):
//   ayah -> "2:255"   hadith -> "bukhari:1"   name -> "5"
import { getBook } from "./books.js";

export const BOOKMARK_TYPES = ["ayah", "hadith", "name"];

export const ayahKey = (surah, ayah) => `${surah}:${ayah}`;
export const hadithKey = (book, number) => `${book}:${number}`;
export const nameKey = (number) => String(number);

/** Sahi key ho to database query wala object, warna null. */
export function parseKey(type, key) {
  if (typeof key !== "string") return null;

  if (type === "ayah") {
    const match = key.match(/^(\d{1,3}):(\d{1,3})$/);
    return match ? { surah: Number(match[1]), ayah: Number(match[2]) } : null;
  }
  if (type === "hadith") {
    const match = key.match(/^([a-z]+):(\d+(?:\.\d+)?)$/);
    return match && getBook(match[1]) ? { book: match[1], number: Number(match[2]) } : null;
  }
  if (type === "name") {
    return /^\d{1,3}$/.test(key) ? { number: Number(key) } : null;
  }
  return null;
}

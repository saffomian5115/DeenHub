// Search ke liye text ko aik jaisi shakal dena. Seed scripts, search, admin aur highlight sab isi ko use karte hain.

// Zer, zabar, pesh, Quranic alamaat, tatweel aur invisible joiners
const MARKS = "\\u0610-\\u061A\\u0640\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u08D3-\\u08FF\\u200C-\\u200F";
const MARKS_RE = new RegExp(`[${MARKS}]`, "g");

// Pehla harf asal shakal hai, baqi us ki dusri shaklein
const VARIANTS = ["اأإآٱ", "يیىئ", "كک", "هہۂۃھەة", "وؤ", "ےۓ"];
const BASE = new Map(VARIANTS.flatMap((group) => [...group].map((ch) => [ch, group[0]])));

const APOSTROPHES = "'’‘`ʿʾ";
const APOSTROPHES_RE = new RegExp(`[${APOSTROPHES}]`, "g");

/** Arabic aur Urdu dono ke liye */
export function normalizeAr(text = "") {
  return [...String(text).normalize("NFC").replace(MARKS_RE, "")]
    .map((ch) => BASE.get(ch) ?? ch)
    .join("")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** English aur Roman */
export function normalizeEn(text = "") {
  return String(text)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(APOSTROPHES_RE, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function isArabicScript(text = "") {
  return /\p{Script=Arabic}/u.test(text);
}

export function normalizeQuery(query = "") {
  return isArabicScript(query) ? normalizeAr(query) : normalizeEn(query);
}

/** Database ke search fields. `roman` sirf 99 Names ke liye. */
export function buildSearch({ arabic = "", urdu = "", english = "", roman = "" }) {
  return {
    searchAr: normalizeAr(arabic),
    searchUr: normalizeAr(urdu),
    searchEn: normalizeEn(`${roman} ${english}`),
  };
}

export function escapeRegex(text = "") {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wordsPattern(text) {
  const words = normalizeQuery(text).split(" ").filter(Boolean);
  if (!words.length) return "";

  const filler = isArabicScript(text) ? `[${MARKS}]*` : `[${APOSTROPHES}]*`;
  const letter = (ch) => {
    const group = VARIANTS.find((g) => g[0] === ch);
    return group ? `[${group}]` : escapeRegex(ch);
  };
  return words.map((word) => [...word].map(letter).join(filler) + filler).join("[^\\p{L}\\p{N}]+");
}

/**
 * Asal (harakat wale) text me query dhoondne wala regex. Query khali ho to null.
 * Array do (AI search ke lafz) to koi bhi lafz highlight hota hai, sirf lafz ke shuru se.
 */
export function highlightRegex(query = "") {
  if (Array.isArray(query)) {
    const patterns = query.map(wordsPattern).filter(Boolean);
    return patterns.length ? new RegExp(`(?<![\\p{L}\\p{M}])(${patterns.join("|")})`, "giu") : null;
  }
  const pattern = wordsPattern(query);
  return pattern ? new RegExp(`(${pattern})`, "giu") : null;
}

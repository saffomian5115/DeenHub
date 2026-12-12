// Language fields ka script check (admin editor + admin APIs dono use karte hain).
//   arabic  -> sirf Arabic letters
//   urdu    -> Arabic script (Urdu bhi usi script me likhi jati hai)
//   roman   -> sirf Latin letters
//   english -> sirf Latin letters
export const FIELD_SCRIPT = { arabic: "arabic", urdu: "urdu", roman: "latin", english: "latin" };

const FIELD_LABEL = { arabic: "Arabic", urdu: "Urdu", roman: "Roman", english: "English" };
const SCRIPT_LABEL = { arabic: "Arabic letters", urdu: "Arabic script", latin: "Latin letters" };

// Urdu/Farsi ke letters jo Arabic me nahi hote (Ta, Da, Rre, Nun ghunna, Do-chashmi he, Bari ye, Keheh, Farsi ye)
const URDU_ONLY = "ٹڈڑںھےۂۓیک";

const isLetter = (ch) => /\p{L}/u.test(ch);
const isArabicScript = (ch) => /\p{Script=Arabic}/u.test(ch);
const isLatinScript = (ch) => /\p{Script=Latin}/u.test(ch);

/** Ek character is script me chalta hai ya nahi (space, digit, punctuation sab allowed). */
export function allowedChar(ch, script) {
  if (!isLetter(ch)) return true; // space, number, punctuation, diacritic marks
  if (script === "latin") return isLatinScript(ch);
  if (!isArabicScript(ch)) return false;
  if (script === "arabic") return !URDU_ONLY.includes(ch);
  return true;
}

/** Ghalat script ke characters hata kar wapas text (live typing ke liye). */
export function stripWrongScript(text, field) {
  const script = FIELD_SCRIPT[field];
  if (!script || !text) return text;
  let clean = "";
  for (const ch of text) if (allowedChar(ch, script)) clean += ch;
  return clean;
}

/** Pehla ghalat character dhoondo, warna null. */
export function wrongScriptChar(text, field) {
  const script = FIELD_SCRIPT[field];
  if (!script || !text) return null;
  for (const ch of text) if (!allowedChar(ch, script)) return ch;
  return null;
}

/** Error message ya null (agar text theek hai). */
export function scriptProblem(field, text) {
  const bad = wrongScriptChar(text, field);
  if (!bad) return null;
  const script = FIELD_SCRIPT[field];
  const extra = script === "arabic" && isArabicScript(bad) ? " Use Urdu for Urdu letters." : "";
  return `${FIELD_LABEL[field]} must be in ${SCRIPT_LABEL[script]} only — "${bad}" is not allowed.${extra}`;
}

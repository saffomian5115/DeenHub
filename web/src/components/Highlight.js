import { highlightRegex } from "@/lib/normalize";

/** Text me search wala lafz <mark> karta hai. query string ya lafzon ki list; khali ho to text waisa hi. */
export default function Highlight({ text = "", query = "" }) {
  const regex = query ? highlightRegex(query) : null;
  if (!regex) return text;
  // Capturing group ki wajah se match hamesha taaq (odd) index pe aata hai
  return text.split(regex).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

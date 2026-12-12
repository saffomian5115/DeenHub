import Link from "next/link";
import { BOOKS } from "@/lib/books";

const SECTIONS = [
  { href: "/quran", arabic: "القرآن الكريم", title: "Quran Majeed", text: "114 Surahs with Urdu and English translation." },
  { href: "/hadith", arabic: "الحديث", title: "Hadith", text: `${BOOKS.length} books, browse by chapter and number.` },
  { href: "/names", arabic: "الأسماء الحسنى", title: "99 Names of Allah", text: "Meanings in Urdu and English, with audio." },
];

export default function HomePage() {
  return (
    <>
      <section className="py-8 text-center">
        <p className="arabic !text-center">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <h1 className="page-title mt-2 flex items-center justify-center gap-3">
          <img src="/logo.png" alt="" width={56} height={56} className="h-14 w-14" />
          DeenHub
        </h1>
        <p className="page-sub">The Quran, Hadith and the Names of Allah in one place.</p>
        <form action="/search" className="mx-auto flex max-w-xl gap-2">
          <input className="input" type="search" name="q" required placeholder="Search in Arabic, Urdu or English" aria-label="Search" />
          <button className="btn btn-primary" type="submit">Search</button>
        </form>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {SECTIONS.map((section) => (
          <Link key={section.href} href={section.href} className="card tile text-center">
            <span className="arabic block !text-center">{section.arabic}</span>
            <h2 className="text-lg font-semibold">{section.title}</h2>
            <p className="muted text-sm">{section.text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}

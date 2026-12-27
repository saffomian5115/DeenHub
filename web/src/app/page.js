import Link from "next/link";
import { BOOKS } from "@/lib/books";

const SECTIONS = [
  { href: "/quran", arabic: "القرآن الكريم", title: "Quran Majeed", text: "114 Surahs with Urdu and English translation." },
  { href: "/hadith", arabic: "الحديث", title: "Hadith", text: `${BOOKS.length} books, browse by chapter and number.` },
  { href: "/names", arabic: "الأسماء الحسنى", title: "99 Names of Allah", text: "Meanings in Urdu and English, with audio." },
];

const THREE_D = [
  { href: "/3d/DeenHub_3D_Hajj_and_Umrah_Guide.html", title: "3D Hajj and Umrah Guide", text: "Every rite of Umrah and Hajj as an interactive 3D walkthrough." },
  { href: "/3d/DeenHub_3D_Hadith_Library.html", title: "3D Hadith Library", text: "Open the Hadith books on a 3D shelf and turn the pages." },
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

      <section className="mt-8">
        <h2 className="page-title !text-xl mb-3">3D</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {THREE_D.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noopener" className="card tile">
              <span className="badge">3D</span>
              <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
              <p className="muted text-sm">{item.text}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import BookmarkButton from "../BookmarkButton";
import Highlight from "../Highlight";
import { getBook } from "@/lib/books";
import { hadithKey } from "@/lib/keys";

/** hadith: { book, number, arabic, urdu, english, grades } */
export default function HadithCard({ hadith, highlight = "", showLink = true }) {
  const reference = `${getBook(hadith.book)?.name ?? hadith.book} ${hadith.number}`;

  return (
    <article id={`hadith-${hadith.number}`} className="card scroll-mt-24">
      <div className="toolbar">
        {showLink ? (
          <Link href={`/hadith/${hadith.book}/number/${hadith.number}`} className="badge hover:text-[var(--gold)]">{reference}</Link>
        ) : (
          <span className="badge">{reference}</span>
        )}
        <BookmarkButton type="hadith" itemKey={hadithKey(hadith.book, hadith.number)} />
      </div>

      {hadith.arabic ? (
        <p className="arabic" lang="ar"><Highlight text={hadith.arabic} query={highlight} /></p>
      ) : (
        <p className="muted">Arabic text not available</p>
      )}
      <p className="urdu lang-ur" lang="ur">
        {hadith.urdu ? <Highlight text={hadith.urdu} query={highlight} /> : <span className="muted">اردو ترجمہ دستیاب نہیں</span>}
      </p>
      <p className="english lang-en mt-2">
        {hadith.english ? <Highlight text={hadith.english} query={highlight} /> : <span className="muted">English translation not available</span>}
      </p>

      {hadith.grades?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {hadith.grades.map((g, i) => (
            <span key={i} className="badge">{g.name}: {g.grade}</span>
          ))}
        </div>
      )}
    </article>
  );
}

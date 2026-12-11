import Link from "next/link";
import BookmarkButton from "../BookmarkButton";
import Highlight from "../Highlight";
import { ayahKey } from "@/lib/keys";

/**
 * ayah: { surah, ayah, arabic, urdu, english }
 * Anchor id: ayah-<surah>-<ayah>  (link: /quran/2#ayah-2-255)
 */
export default function AyahCard({ ayah, surahName = "", highlight = "", showLink = false }) {
  const key = ayahKey(ayah.surah, ayah.ayah);
  const anchor = `ayah-${ayah.surah}-${ayah.ayah}`;
  const reference = `${surahName || `Surah ${ayah.surah}`} ${key}`;

  return (
    <article id={anchor} className="card scroll-mt-24">
      <div className="toolbar">
        {showLink ? (
          <Link href={`/quran/${ayah.surah}#${anchor}`} className="badge hover:text-[var(--gold)]">{reference}</Link>
        ) : (
          <span className="badge">{reference}</span>
        )}
        <BookmarkButton type="ayah" itemKey={key} />
      </div>

      <p className="arabic" lang="ar"><Highlight text={ayah.arabic} query={highlight} /></p>
      <p className="urdu lang-ur" lang="ur">
        {ayah.urdu ? <Highlight text={ayah.urdu} query={highlight} /> : <span className="muted">اردو ترجمہ دستیاب نہیں</span>}
      </p>
      <p className="english lang-en mt-2">
        {ayah.english ? <Highlight text={ayah.english} query={highlight} /> : <span className="muted">English translation not available</span>}
      </p>
    </article>
  );
}

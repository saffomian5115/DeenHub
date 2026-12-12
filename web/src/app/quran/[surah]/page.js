import Link from "next/link";
import { notFound } from "next/navigation";
import AyahCard from "@/components/cards/AyahCard";
import ReaderControls from "@/components/ReaderControls";
import { connectDB } from "@/lib/db";
import Surah from "@/models/Surah";
import Ayah from "@/models/Ayah";

export const dynamic = "force-dynamic";

const parseNumber = (value) => (/^\d{1,3}$/.test(value) ? Number(value) : null);

export async function generateMetadata({ params }) {
  const number = parseNumber((await params).surah);
  if (!number) return { title: "Quran" };
  await connectDB();
  const surah = await Surah.findOne({ number }).lean();
  return { title: surah ? `${surah.nameEnglish} (${number})` : "Quran" };
}

export default async function SurahPage({ params }) {
  const number = parseNumber((await params).surah);
  if (!number) notFound();

  await connectDB();
  const [surah, ayahs] = await Promise.all([
    Surah.findOne({ number }).lean(),
    Ayah.find({ surah: number }).sort({ ayah: 1 }).select("-_id -searchAr -searchUr -searchEn").lean(),
  ]);
  if (!surah) notFound();

  const hasPrev = number > 1;
  const hasNext = number < 114;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/quran">Quran</Link>
        <span>/</span>
        <span>{surah.nameEnglish}</span>
      </nav>

      <header className="mb-4 text-center">
        <p className="arabic !text-center" lang="ar">{surah.nameArabic}</p>
        <h1 className="page-title">{number}. {surah.nameEnglish}</h1>
        <p className="page-sub">{surah.meaningEnglish} · {surah.ayahCount} ayahs · {surah.revelation}</p>
        {number !== 1 && number !== 9 && <p className="arabic !text-center" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>}
      </header>

      <ReaderControls surah={number} ayahCount={surah.ayahCount} />

      {ayahs.length ? (
        <div className="stack">
          {ayahs.map((ayah) => (
            <AyahCard key={ayah.ayah} ayah={ayah} surahName={surah.nameEnglish} />
          ))}
        </div>
      ) : (
        <p className="empty">No ayahs found. Run: npm run seed:quran</p>
      )}

      <nav className="mt-8 flex justify-between gap-3" aria-label="Surah navigation">
        {hasPrev ? <Link href={`/quran/${number - 1}`} className="btn">‹ Previous Surah</Link> : <span />}
        {hasNext ? <Link href={`/quran/${number + 1}`} className="btn">Next Surah ›</Link> : <span />}
      </nav>
    </>
  );
}

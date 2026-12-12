import Link from "next/link";
import ViewToggle from "@/components/ViewToggle";
import { connectDB } from "@/lib/db";
import Surah from "@/models/Surah";

export const metadata = { title: "Quran" };
export const dynamic = "force-dynamic";

export default async function QuranPage() {
  await connectDB();
  const surahs = await Surah.find().sort({ number: 1 }).select("-_id").lean();

  return (
    <>
      <h1 className="page-title">Quran Majeed</h1>
      <div className="toolbar">
        <p className="page-sub !mb-0">114 Surahs with Urdu and English translation</p>
        <ViewToggle />
      </div>

      {surahs.length ? (
        <div className="grid-cards">
          {surahs.map((s) => (
            <Link key={s.number} href={`/quran/${s.number}`} className="card tile flex items-center gap-3">
              <span className="badge shrink-0">{s.number}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{s.nameEnglish}</span>
                <span className="muted block text-sm">{s.meaningEnglish} · {s.ayahCount} ayahs · {s.revelation}</span>
              </span>
              <span className="arabic !w-auto shrink-0 !text-[1.4rem]" lang="ar">{s.nameArabic}</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty">No Surahs found. Run: npm run seed:quran</p>
      )}
    </>
  );
}

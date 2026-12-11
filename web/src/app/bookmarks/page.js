import Link from "next/link";
import Pagination from "@/components/Pagination";
import AyahCard from "@/components/cards/AyahCard";
import HadithCard from "@/components/cards/HadithCard";
import NameCard from "@/components/cards/NameCard";
import { requireUser } from "@/lib/auth";
import { ayahKey, hadithKey, nameKey, parseKey } from "@/lib/keys";
import Bookmark from "@/models/Bookmark";
import Ayah from "@/models/Ayah";
import Surah from "@/models/Surah";
import Hadith from "@/models/Hadith";
import Name from "@/models/Name";

export const metadata = { title: "My Bookmarks" };

const PER_PAGE = 20;
const TABS = [
  { type: "ayah", label: "Ayahs", model: Ayah, keyOf: (d) => ayahKey(d.surah, d.ayah), browse: "/quran" },
  { type: "hadith", label: "Hadith", model: Hadith, keyOf: (d) => hadithKey(d.book, d.number), browse: "/hadith" },
  { type: "name", label: "Names", model: Name, keyOf: (d) => nameKey(d.number), browse: "/names" },
];

export default async function BookmarksPage({ searchParams }) {
  const params = await searchParams;
  const tab = TABS.find((t) => t.type === params.type) ?? TABS[0];
  const user = await requireUser("/bookmarks");

  const counts = await Promise.all(TABS.map((t) => Bookmark.countDocuments({ userId: user.id, type: t.type })));
  const total = counts[TABS.indexOf(tab)];
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(totalPages, Math.max(1, parseInt(params.page, 10) || 1));

  const saved = await Bookmark.find({ userId: user.id, type: tab.type })
    .sort({ createdAt: -1 })
    .skip((page - 1) * PER_PAGE)
    .limit(PER_PAGE)
    .lean();

  const queries = saved.map((b) => parseKey(tab.type, b.key)).filter(Boolean);
  const docs = queries.length ? await tab.model.find({ $or: queries }).select("-_id -searchAr -searchUr -searchEn").lean() : [];

  // Bookmark wali tarteeb (naya pehle) barqarar rakho
  const byKey = new Map(docs.map((d) => [tab.keyOf(d), d]));
  const items = saved.map((b) => byKey.get(b.key)).filter(Boolean);

  const surahs = tab.type === "ayah" && items.length ? await Surah.find({ number: { $in: items.map((d) => d.surah) } }).lean() : [];
  const surahNames = new Map(surahs.map((s) => [s.number, s.nameEnglish]));

  return (
    <>
      <h1 className="page-title">My Bookmarks</h1>
      <p className="page-sub">Saved by {user.name}</p>

      <nav className="tabs">
        {TABS.map((t, i) => (
          <Link key={t.type} href={`/bookmarks?type=${t.type}`} className={`tab ${t === tab ? "active" : ""}`}>
            {t.label} ({counts[i]})
          </Link>
        ))}
      </nav>

      {items.length === 0 ? (
        <div className="empty">
          <p className="mb-3">No bookmarks here yet.</p>
          <Link href={tab.browse} className="btn">Browse {tab.label}</Link>
        </div>
      ) : (
        <div className={tab.type === "name" ? "grid-cards" : "stack"}>
          {items.map((item) => {
            const key = tab.keyOf(item);
            if (tab.type === "ayah") return <AyahCard key={key} ayah={item} surahName={surahNames.get(item.surah)} showLink />;
            if (tab.type === "hadith") return <HadithCard key={key} hadith={item} />;
            return <NameCard key={key} name={item} />;
          })}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} basePath="/bookmarks" params={{ type: tab.type }} />
    </>
  );
}

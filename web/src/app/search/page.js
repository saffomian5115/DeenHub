import Link from "next/link";
import AyahCard from "@/components/cards/AyahCard";
import HadithCard from "@/components/cards/HadithCard";
import NameCard from "@/components/cards/NameCard";
import Pagination from "@/components/Pagination";
import { BOOKS } from "@/lib/books";
import { runSearch } from "@/lib/search";

export const metadata = { title: "Search" };
export const dynamic = "force-dynamic";

const TYPES = [
  { value: "all", label: "All" },
  { value: "quran", label: "Quran" },
  { value: "hadith", label: "Hadith" },
  { value: "names", label: "99 Names" },
];
const one = (value) => (Array.isArray(value) ? value[0] : value) ?? "";

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const q = one(params.q).trim().slice(0, 100);
  const type = TYPES.some((t) => t.value === one(params.type)) ? one(params.type) : "all";
  const book = BOOKS.some((b) => b.slug === one(params.book)) ? one(params.book) : "";
  const requestedPage = Math.max(1, parseInt(one(params.page), 10) || 1);

  let result = null;
  let failed = false;
  if (q) {
    try {
      result = await runSearch({ q, type, book, page: requestedPage });
      // Page number hadd se bahar ho (URL haath se badla) to aakhri page dikhao
      const only = type === "all" ? null : result.sections[type];
      const last = only ? Math.max(1, Math.ceil(only.total / result.limit)) : 1;
      if (only && requestedPage > last) result = await runSearch({ q, type, book, page: last });
    } catch (error) {
      console.error("Search fail:", error);
      failed = true;
    }
  }

  const { exact, sections } = result ?? { exact: null, sections: {} };
  const parts = [
    { key: "quran", title: "Quran", data: sections.quran },
    { key: "hadith", title: "Hadith", data: sections.hadith },
    { key: "names", title: "99 Names", data: sections.names },
  ].filter((p) => p.data);
  const total = parts.reduce((sum, p) => sum + p.data.total, 0) + (exact ? 1 : 0);
  const single = type !== "all" ? parts[0] : null;
  const totalPages = single ? Math.max(1, Math.ceil(single.data.total / result.limit)) : 1;
  const page = Math.min(requestedPage, totalPages);
  const highlight = result?.parsed.ref ? "" : q;
  const href = (key) => `/search?${new URLSearchParams({ q, type: key, ...(key === "hadith" && book ? { book } : {}) })}`;

  const renderItems = (key, data) => {
    if (key === "quran") return data.items.map((a) => <AyahCard key={`${a.surah}:${a.ayah}`} ayah={a} surahName={data.surahNames.get(a.surah)} highlight={highlight} showLink />);
    if (key === "hadith") return data.items.map((h) => <HadithCard key={`${h.book}:${h.number}`} hadith={h} highlight={highlight} />);
    return data.items.map((n) => <NameCard key={n.number} name={n} highlight={highlight} />);
  };

  return (
    <>
      <h1 className="page-title">Search</h1>
      <p className="page-sub">Search the Quran, Hadith and the 99 Names in Arabic, Urdu or English</p>

      <form action="/search" className="card mb-6 flex flex-wrap items-center gap-2">
        <input className="input !w-auto min-w-48 flex-1" type="search" name="q" defaultValue={q} placeholder="e.g. patience, صبر, 2:255, bukhari 1" aria-label="Search" required maxLength={100} />
        <select className="input !w-auto" name="type" defaultValue={type} aria-label="Search in">
          {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <select className="input !w-auto" name="book" defaultValue={book} aria-label="Hadith book">
          <option value="">All Hadith books</option>
          {BOOKS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
        </select>
        <button className="btn btn-primary" type="submit">Search</button>
      </form>

      {!q && <p className="empty">Type a word to search. You can also type a reference like 2:255 or bukhari 1.</p>}
      {failed && <p className="alert alert-error">Search failed. Check that MongoDB is running.</p>}

      {result && (
        <>
          <p className="muted mb-4 text-sm">{total} result{total === 1 ? "" : "s"} for “{q}” · {result.ms} ms</p>

          {exact && (
            <section className="mb-8">
              <h2 className="mb-3 text-xl font-semibold text-[var(--gold)]">Exact match</h2>
              {exact.type === "ayah"
                ? <AyahCard ayah={exact.item} surahName={exact.surahName} showLink />
                : <HadithCard hadith={exact.item} />}
            </section>
          )}

          {parts.map(({ key, title, data }) => (
            data.total > 0 && (
              <section key={key} className="mb-8">
                <div className="toolbar">
                  <h2 className="text-xl font-semibold text-[var(--gold)]">{title} ({data.total})</h2>
                  {!single && data.total > data.items.length && <Link href={href(key)} className="btn btn-sm">View all {data.total}</Link>}
                </div>
                <div className={key === "names" ? "grid-cards" : "stack"}>{renderItems(key, data)}</div>
              </section>
            )
          ))}

          {total === 0 && !failed && <p className="empty">No results found. Try another word or spelling.</p>}

          {single && <Pagination page={page} totalPages={totalPages} basePath="/search" params={{ q, type, book: type === "hadith" ? book : "" }} />}
        </>
      )}
    </>
  );
}

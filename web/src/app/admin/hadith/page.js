import Link from "next/link";
import ContentEditor from "@/components/admin/ContentEditor";
import { requireAdmin } from "@/lib/auth";
import { BOOKS, getBook } from "@/lib/books";
import { connectDB } from "@/lib/db";
import Hadith from "@/models/Hadith";

export const metadata = { title: "Hadith" };
export const dynamic = "force-dynamic";

const one = (v) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function AdminHadithPage({ searchParams }) {
  await requireAdmin("/admin/hadith");
  const params = await searchParams;
  const bookSlug = getBook(one(params.book))?.slug ?? "";
  const numberText = one(params.number);
  const creating = one(params.new) === "1";
  const searched = Boolean(one(params.book) || numberText);

  let hadith = null;
  if (bookSlug && /^\d{1,5}(\.\d{1,2})?$/.test(numberText)) {
    await connectDB();
    hadith = await Hadith.findOne({ book: bookSlug, number: Number(numberText) }).select("-_id -searchAr -searchUr -searchEn -grades").lean();
  }

  return (
    <>
      <div className="toolbar mt-4">
        <p className="page-sub !m-0">Find a Hadith to edit or delete it, or add a new one.</p>
        <Link href="/admin/hadith?new=1" className="btn btn-sm">Add a Hadith</Link>
      </div>

      <form action="/admin/hadith" className="card mb-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="label" htmlFor="book">Book</label>
          <select id="book" name="book" defaultValue={bookSlug} className="input !w-auto">
            {BOOKS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="number">Hadith number</label>
          <input id="number" name="number" defaultValue={numberText} inputMode="decimal" className="input !w-32" required />
        </div>
        <button className="btn btn-primary" type="submit">Find</button>
      </form>

      {creating && <ContentEditor key="new" kind="hadith" mode="create" item={{ book: bookSlug || BOOKS[0].slug }} />}
      {searched && !hadith && !creating && <p className="alert alert-error">Hadith not found.</p>}
      {hadith && (
        <section>
          <div className="toolbar">
            <h2 className="text-xl font-semibold text-[var(--gold)]">{getBook(hadith.book).name} {hadith.number}</h2>
            <Link href={`/hadith/${hadith.book}/number/${hadith.number}`} className="btn btn-sm">View on site</Link>
          </div>
          <ContentEditor key={`${hadith.book}:${hadith.number}`} kind="hadith" item={hadith} />
        </section>
      )}
    </>
  );
}

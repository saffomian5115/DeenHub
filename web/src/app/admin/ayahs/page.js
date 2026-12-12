import Link from "next/link";
import ContentEditor from "@/components/admin/ContentEditor";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Ayah from "@/models/Ayah";
import Surah from "@/models/Surah";

export const metadata = { title: "Quran translations" };
export const dynamic = "force-dynamic";

const one = (v) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function AdminAyahsPage({ searchParams }) {
  await requireAdmin("/admin/ayahs");
  const params = await searchParams;
  const surahText = one(params.surah);
  const ayahText = one(params.ayah);
  const searched = Boolean(surahText || ayahText);

  let ayah = null;
  let surah = null;
  if (/^\d{1,3}$/.test(surahText) && /^\d{1,3}$/.test(ayahText)) {
    await connectDB();
    [ayah, surah] = await Promise.all([
      Ayah.findOne({ surah: Number(surahText), ayah: Number(ayahText) }).select("-_id -searchAr -searchUr -searchEn").lean(),
      Surah.findOne({ number: Number(surahText) }).lean(),
    ]);
  }

  return (
    <>
      <p className="page-sub mt-4">Edit the Urdu or English translation of an ayah. The Arabic text of the Quran cannot be changed.</p>

      <form action="/admin/ayahs" className="card mb-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="label" htmlFor="surah">Surah (1-114)</label>
          <input id="surah" name="surah" type="number" min="1" max="114" defaultValue={surahText} className="input !w-28" required />
        </div>
        <div>
          <label className="label" htmlFor="ayah">Ayah</label>
          <input id="ayah" name="ayah" type="number" min="1" max="286" defaultValue={ayahText} className="input !w-28" required />
        </div>
        <button className="btn btn-primary" type="submit">Find</button>
      </form>

      {searched && !ayah && <p className="alert alert-error">Ayah not found.</p>}
      {ayah && (
        <section>
          <div className="toolbar">
            <h2 className="text-xl font-semibold text-[var(--gold)]">{surah?.nameEnglish ?? `Surah ${ayah.surah}`} {ayah.surah}:{ayah.ayah}</h2>
            <Link href={`/quran/${ayah.surah}#ayah-${ayah.surah}-${ayah.ayah}`} className="btn btn-sm">View on site</Link>
          </div>
          <ContentEditor key={`${ayah.surah}:${ayah.ayah}`} kind="ayah" item={ayah} />
        </section>
      )}
    </>
  );
}

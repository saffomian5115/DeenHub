import Link from "next/link";
import ContentEditor from "@/components/admin/ContentEditor";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Name from "@/models/Name";

export const metadata = { title: "Names" };
export const dynamic = "force-dynamic";

export default async function AdminNamesPage({ searchParams }) {
  await requireAdmin("/admin/names");
  const params = await searchParams;
  await connectDB();

  const names = await Name.find().sort({ number: 1 }).select("-_id -searchAr -searchUr -searchEn").lean();
  const editNumber = /^\d{1,3}$/.test(params.edit ?? "") ? Number(params.edit) : null;
  const editing = editNumber ? names.find((n) => n.number === editNumber) : null;
  const creating = params.new === "1";

  return (
    <>
      <div className="toolbar mt-4">
        <p className="page-sub !m-0">{names.length} names. The audio timing of a name is not changed here.</p>
        <Link href="/admin/names?new=1" className="btn btn-sm">Add a name</Link>
      </div>

      {creating && <ContentEditor key="new" kind="name" mode="create" />}
      {editNumber && !editing && <p className="alert alert-error">Name {editNumber} not found.</p>}
      {editing && (
        <section className="mb-6">
          <h2 className="mb-3 text-xl font-semibold text-[var(--gold)]">Edit name {editing.number}</h2>
          <ContentEditor key={editing.number} kind="name" item={editing} />
        </section>
      )}

      <div className="card table-wrap">
        <table className="table">
          <thead><tr><th>#</th><th>Arabic</th><th>Roman</th><th>Urdu</th><th>English</th><th /></tr></thead>
          <tbody>
            {names.map((n) => (
              <tr key={n.number}>
                <td>{n.number}</td>
                <td className="arabic !text-[1.2rem]" lang="ar">{n.arabic}</td>
                <td>{n.roman}</td>
                <td className="urdu" lang="ur">{n.urdu}</td>
                <td>{n.english}</td>
                <td><Link href={`/admin/names?edit=${n.number}`} className="btn btn-sm">Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { BOOKS } from "@/lib/books";
import User from "@/models/User";
import Feedback from "@/models/Feedback";
import Bookmark from "@/models/Bookmark";
import Surah from "@/models/Surah";
import Ayah from "@/models/Ayah";
import Name from "@/models/Name";
import Hadith from "@/models/Hadith";

export const metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

const fmt = (n) => n.toLocaleString("en-US");

export default async function AdminDashboard() {
  await requireAdmin("/admin");
  await connectDB();
  const [users, admins, bookmarks, surahs, ayahs, names, perBook, newFeedback] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "admin" }),
    Bookmark.countDocuments(),
    Surah.countDocuments(),
    Ayah.countDocuments(),
    Name.countDocuments(),
    Hadith.aggregate([{ $group: { _id: "$book", count: { $sum: 1 } } }]),
    Feedback.countDocuments({ status: "new" }),
  ]);
  const hadithOf = new Map(perBook.map((b) => [b._id, b.count]));
  const hadithTotal = perBook.reduce((sum, b) => sum + b.count, 0);

  const cards = [
    { label: "Registered users", value: users, note: `${admins} admin`, href: "/admin/users" },
    { label: "Feedback (new)", value: newFeedback, note: "Unread messages", href: "/admin/feedback" },
    { label: "Bookmarks", value: bookmarks },
    { label: "Surahs", value: surahs, note: `${fmt(ayahs)} ayahs`, href: "/admin/ayahs" },
    { label: "Hadith", value: hadithTotal, note: `${perBook.length} books`, href: "/admin/hadith" },
    { label: "Names of Allah", value: names, href: "/admin/names" },
  ];

  return (
    <>
      <div className="grid-cards">
        {cards.map((c) => {
          const body = (
            <>
              <p className="muted text-sm">{c.label}</p>
              <p className="stat">{fmt(c.value)}</p>
              {c.note && <p className="muted text-sm">{c.note}</p>}
            </>
          );
          return c.href
            ? <Link key={c.label} href={c.href} className="card tile">{body}</Link>
            : <div key={c.label} className="card">{body}</div>;
        })}
      </div>

      <h2 className="mb-3 mt-8 text-xl font-semibold text-[var(--gold)]">Hadith per book</h2>
      <div className="card table-wrap">
        <table className="table">
          <thead><tr><th>Book</th><th>Hadith</th></tr></thead>
          <tbody>
            {BOOKS.map((b) => <tr key={b.slug}><td>{b.name}</td><td>{fmt(hadithOf.get(b.slug) ?? 0)}</td></tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}

import Link from "next/link";
import ViewToggle from "@/components/ViewToggle";
import { connectDB } from "@/lib/db";
import Book from "@/models/Book";

export const metadata = { title: "Hadith" };
export const dynamic = "force-dynamic";

export default async function HadithPage() {
  await connectDB();
  const books = await Book.find().sort({ order: 1 }).select("-_id").lean();

  return (
    <>
      <h1 className="page-title">Hadith</h1>
      <div className="toolbar">
        <p className="page-sub !mb-0">Five books, with Arabic, Urdu and English</p>
        <ViewToggle />
      </div>

      {books.length ? (
        <div className="grid-cards">
          {books.map((book) => (
            <Link key={book.slug} href={`/hadith/${book.slug}`} className="card tile text-center">
              <span className="arabic block !text-center" lang="ar">{book.nameArabic}</span>
              <span className="block text-lg font-semibold">{book.name}</span>
              <span className="urdu lang-ur block !text-center" lang="ur">{book.nameUrdu}</span>
              <span className="badge mt-2">{book.hadithCount.toLocaleString("en-US")} hadith</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty">No books found. Run: npm run seed:hadith</p>
      )}
    </>
  );
}

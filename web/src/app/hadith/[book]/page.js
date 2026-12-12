import Link from "next/link";
import { notFound } from "next/navigation";
import HadithJump from "@/components/HadithJump";
import ViewToggle from "@/components/ViewToggle";
import { connectDB } from "@/lib/db";
import { getBook } from "@/lib/books";
import Book from "@/models/Book";
import Chapter from "@/models/Chapter";
import Hadith from "@/models/Hadith";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const book = getBook((await params).book);
  return { title: book ? book.name : "Hadith" };
}

export default async function BookPage({ params }) {
  const slug = (await params).book;
  if (!getBook(slug)) notFound();

  await connectDB();
  const [book, chapters, counts] = await Promise.all([
    Book.findOne({ slug }).lean(),
    Chapter.find({ book: slug }).sort({ number: 1 }).select("-_id").lean(),
    Hadith.aggregate([{ $match: { book: slug } }, { $group: { _id: "$chapter", count: { $sum: 1 } } }]),
  ]);
  if (!book) notFound();

  const countOf = new Map(counts.map((c) => [c._id, c.count]));

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/hadith">Hadith</Link>
        <span>/</span>
        <span>{book.name}</span>
      </nav>

      <header className="mb-4 text-center">
        <p className="arabic !text-center" lang="ar">{book.nameArabic}</p>
        <h1 className="page-title">{book.name}</h1>
        <p className="page-sub">{book.hadithCount.toLocaleString("en-US")} hadith · {chapters.length} chapters</p>
      </header>

      <div className="toolbar">
        <HadithJump book={slug} />
        <ViewToggle />
      </div>

      {chapters.length ? (
        <div className="grid-cards">
          {chapters.map((chapter) => (
            <Link key={chapter.number} href={`/hadith/${slug}/${chapter.number}`} className="card tile flex items-center gap-3">
              <span className="badge shrink-0">{chapter.number}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{chapter.nameEnglish || `Chapter ${chapter.number}`}</span>
                <span className="muted block text-sm">{countOf.get(chapter.number) ?? 0} hadith · {chapter.firstHadith}-{chapter.lastHadith}</span>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty">No chapters found. Run: npm run seed:hadith</p>
      )}
    </>
  );
}

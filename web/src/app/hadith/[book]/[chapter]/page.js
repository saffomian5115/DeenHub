import Link from "next/link";
import { notFound } from "next/navigation";
import HadithCard from "@/components/cards/HadithCard";
import HadithJump from "@/components/HadithJump";
import Pagination from "@/components/Pagination";
import ReaderControls from "@/components/ReaderControls";
import { connectDB } from "@/lib/db";
import { getBook } from "@/lib/books";
import Chapter from "@/models/Chapter";
import Hadith from "@/models/Hadith";

export const dynamic = "force-dynamic";

const PER_PAGE = 20;

export async function generateMetadata({ params }) {
  const { book } = await params;
  return { title: getBook(book)?.name ?? "Hadith" };
}

export default async function ChapterPage({ params, searchParams }) {
  const { book: slug, chapter: chapterParam } = await params;
  const book = getBook(slug);
  if (!book || !/^\d{1,3}$/.test(chapterParam)) notFound();
  const number = Number(chapterParam);

  await connectDB();
  const chapter = await Chapter.findOne({ book: slug, number }).lean();
  if (!chapter) notFound();

  const total = await Hadith.countDocuments({ book: slug, chapter: number });
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(totalPages, Math.max(1, parseInt((await searchParams).page, 10) || 1));

  const [hadith, prev, next] = await Promise.all([
    Hadith.find({ book: slug, chapter: number }).sort({ number: 1 }).skip((page - 1) * PER_PAGE).limit(PER_PAGE).select("-_id -searchAr -searchUr -searchEn").lean(),
    Chapter.findOne({ book: slug, number: { $lt: number } }).sort({ number: -1 }).lean(),
    Chapter.findOne({ book: slug, number: { $gt: number } }).sort({ number: 1 }).lean(),
  ]);

  const title = chapter.nameEnglish || `Chapter ${number}`;
  const basePath = `/hadith/${slug}/${number}`;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/hadith">Hadith</Link>
        <span>/</span>
        <Link href={`/hadith/${slug}`}>{book.name}</Link>
        <span>/</span>
        <span>{title}</span>
      </nav>

      <h1 className="page-title">{number}. {title}</h1>
      <p className="page-sub">{total} hadith · {chapter.firstHadith}-{chapter.lastHadith}</p>

      <div className="toolbar"><HadithJump book={slug} /></div>
      <ReaderControls />

      <div className="stack">
        {hadith.map((item) => (
          <HadithCard key={item.number} hadith={item} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} basePath={basePath} />

      <nav className="mt-8 flex justify-between gap-3" aria-label="Chapter navigation">
        {prev ? <Link href={`/hadith/${slug}/${prev.number}`} className="btn">‹ Previous chapter</Link> : <span />}
        {next ? <Link href={`/hadith/${slug}/${next.number}`} className="btn">Next chapter ›</Link> : <span />}
      </nav>
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import HadithCard from "@/components/cards/HadithCard";
import HadithJump from "@/components/HadithJump";
import ReaderControls from "@/components/ReaderControls";
import { connectDB } from "@/lib/db";
import { getBook } from "@/lib/books";
import Chapter from "@/models/Chapter";
import Hadith from "@/models/Hadith";

export const dynamic = "force-dynamic";

const parseNumber = (value) => (/^\d{1,5}(\.\d{1,2})?$/.test(value) ? Number(value) : null);

export async function generateMetadata({ params }) {
  const { book, number } = await params;
  const info = getBook(book);
  return { title: info ? `${info.name} ${number}` : "Hadith" };
}

export default async function HadithNumberPage({ params }) {
  const { book: slug, number: numberParam } = await params;
  const book = getBook(slug);
  const number = parseNumber(numberParam);
  if (!book || number === null) notFound();

  await connectDB();
  const hadith = await Hadith.findOne({ book: slug, number }).select("-_id -searchAr -searchUr -searchEn").lean();
  if (!hadith) notFound();

  const [chapter, prev, next] = await Promise.all([
    Chapter.findOne({ book: slug, number: hadith.chapter }).lean(),
    Hadith.findOne({ book: slug, number: { $lt: number } }).sort({ number: -1 }).select("number").lean(),
    Hadith.findOne({ book: slug, number: { $gt: number } }).sort({ number: 1 }).select("number").lean(),
  ]);
  const chapterTitle = chapter?.nameEnglish || `Chapter ${hadith.chapter}`;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/hadith">Hadith</Link>
        <span>/</span>
        <Link href={`/hadith/${slug}`}>{book.name}</Link>
        <span>/</span>
        <Link href={`/hadith/${slug}/${hadith.chapter}`}>{chapterTitle}</Link>
      </nav>

      <h1 className="page-title">{book.name} {number}</h1>
      <p className="page-sub">{chapterTitle}</p>

      <div className="toolbar"><HadithJump book={slug} /></div>
      <ReaderControls />

      <HadithCard hadith={hadith} showLink={false} />

      <nav className="mt-8 flex justify-between gap-3" aria-label="Hadith navigation">
        {prev ? <Link href={`/hadith/${slug}/number/${prev.number}`} className="btn">‹ Previous hadith</Link> : <span />}
        {next ? <Link href={`/hadith/${slug}/number/${next.number}`} className="btn">Next hadith ›</Link> : <span />}
      </nav>
    </>
  );
}

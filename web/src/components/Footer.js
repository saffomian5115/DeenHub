import Link from "next/link";

export default function Footer() {
  return (
    <footer className="muted border-t border-[var(--line)] px-4 py-5 text-center text-sm">
      <p>DeenHub: Final Year Project, Department of Information Technology, BZU Multan</p>
      <p>Quran and Hadith text: fawazahmed0 quran-api and hadith-api datasets</p>
      <p className="mt-2">
        <Link href="/feedback" className="underline hover:text-[var(--gold)]">Feedback / Complaint</Link>
      </p>
    </footer>
  );
}

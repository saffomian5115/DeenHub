import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: { default: "Admin", template: "%s | Admin | DeenHub" } };

const TABS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/feedback", label: "Feedback" },  { href: "/admin/names", label: "Names" },
  { href: "/admin/ayahs", label: "Quran translations" },
  { href: "/admin/hadith", label: "Hadith" },
];

// Har admin page apna check bhi khud karta hai, kyunki layout client-side navigation me dobara nahi chalta.
export default async function AdminLayout({ children }) {
  await requireAdmin();
  return (
    <>
      <h1 className="page-title">Admin panel</h1>
      <nav className="tabs mt-3" aria-label="Admin sections">
        {TABS.map((tab) => <Link key={tab.href} href={tab.href} className="tab">{tab.label}</Link>)}
      </nav>
      {children}
    </>
  );
}

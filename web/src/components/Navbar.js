"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import LanguageToggle from "./LanguageToggle";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/quran", label: "Quran" },
  { href: "/hadith", label: "Hadith" },
  { href: "/names", label: "99 Names" },
  { href: "/search", label: "Search" },
  { href: "/bookmarks", label: "Bookmarks" },
  { href: "/feedback", label: "Feedback" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  const links = session?.user?.role === "admin" ? [...LINKS, { href: "/admin", label: "Admin" }] : LINKS;
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[68rem] flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" onClick={close} className="flex items-center gap-2 text-xl font-bold text-[var(--gold)]">
          <img src="/logo.png" alt="" width={32} height={32} className="h-8 w-8" />
          DeenHub
        </Link>

        <button type="button" className="btn btn-sm lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>

        <nav className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-5`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className={isActive(link.href) ? "font-semibold text-[var(--gold)]" : "hover:text-[var(--gold)]"}
            >
              {link.label}
            </Link>
          ))}

          <LanguageToggle />

          {status === "authenticated" && (
            <button type="button" className="btn btn-sm self-start lg:self-auto" onClick={() => signOut({ callbackUrl: "/" })}>
              Logout
            </button>
          )}
          {status === "unauthenticated" && (
            <Link href="/login" onClick={close} className="btn btn-sm btn-primary self-start lg:self-auto">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

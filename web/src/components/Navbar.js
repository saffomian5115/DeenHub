"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import LanguageToggle from "./LanguageToggle";

const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

function HomeIcon() {
  return (
    <svg {...svg}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V21h13V9.5" />
      <path d="M10 21v-6h4v6" />
    </svg>
  );
}

function QuranIcon() {
  return (
    <svg {...svg}>
      <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

function HadithIcon() {
  return (
    <svg {...svg}>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z" />
      <path d="M5 17a3 3 0 0 1 3-3h11" />
      <path d="M9 8h6M9 11h4" />
    </svg>
  );
}

function NamesIcon() {
  return (
    <svg {...svg}>
      <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg {...svg}>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg {...svg}>
      <path d="M6 3h12v18l-6-4.5L6 21Z" />
    </svg>
  );
}

function FeedbackIcon() {
  return (
    <svg {...svg}>
      <path d="M21 12a8 8 0 0 1-8 8H4l1.8-3.6A8 8 0 1 1 21 12Z" />
      <path d="M9 11h6M9 14.5h3" />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg {...svg}>
      <path d="M12 2.8 21 7.6v8.8L12 21.2 3 16.4V7.6Z" />
      <path d="M3 7.6 12 12.4l9-4.8" />
      <path d="M12 12.4v8.8" />
    </svg>
  );
}

function AdminIcon() {
  return (
    <svg {...svg}>
      <path d="M12 3 5 6v6c0 4.2 3 7.5 7 9 4-1.5 7-4.8 7-9V6Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

const LINKS = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/quran", label: "Quran", Icon: QuranIcon },
  { href: "/hadith", label: "Hadith", Icon: HadithIcon },
  { href: "/names", label: "99 Names", Icon: NamesIcon },
  { href: "/search", label: "Search", Icon: SearchIcon },
  { href: "/bookmarks", label: "Bookmarks", Icon: BookmarkIcon },
  { href: "/feedback", label: "Feedback", Icon: FeedbackIcon },
  { href: "/3d", label: "3D", Icon: CubeIcon },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  const links = session?.user?.role === "admin" ? [...LINKS, { href: "/admin", label: "Admin", Icon: AdminIcon }] : LINKS;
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
          <div className={`${open ? "flex" : "hidden"} flex-wrap items-center gap-1 lg:flex`}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-label={link.label}
                title={link.label}
                className={`nav-icon ${isActive(link.href) ? "active" : ""}`}
              >
                <link.Icon />
              </Link>
            ))}
          </div>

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

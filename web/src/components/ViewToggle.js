"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "deenhub-view";

const GridIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const ListIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6h12M9 12h12M9 18h12" />
    <path d="M4 6h.01M4 12h.01M4 18h.01" />
  </svg>
);

/**
 * Aik hi icon button: click se grid aur list ke darmiyan switch hota hai.
 * Html pe data-view lagata hai, jo globals.css me .grid-cards ko list bana deta hai.
 * Pasand yaad rehti hai.
 */
export default function ViewToggle() {
  const [view, setView] = useState("grid");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "grid" || saved === "list") {
        setView(saved);
        document.documentElement.dataset.view = saved;
      }
    } catch {}
    // Doosre pages pe grid hi rahe
    return () => delete document.documentElement.dataset.view;
  }, []);

  const isList = view === "list";
  const label = isList ? "Show as grid" : "Show as list";

  const toggle = () => {
    const next = isList ? "grid" : "list";
    setView(next);
    document.documentElement.dataset.view = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  return (
    <button type="button" className="btn btn-sm view-btn" onClick={toggle} title={label} aria-label={label}>
      {isList ? <GridIcon /> : <ListIcon />}
    </button>
  );
}

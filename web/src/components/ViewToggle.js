"use client";

import { useEffect, useState } from "react";

const OPTIONS = [
  { value: "grid", label: "Grid" },
  { value: "list", label: "List" },
];
const STORAGE_KEY = "deenhub-view";

/**
 * Grid / List switch. Html pe data-view lagata hai, jo globals.css me
 * .grid-cards ko aik column (list) bana deta hai. Pasand yaad rehti hai.
 */
export default function ViewToggle() {
  const [view, setView] = useState("grid");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (OPTIONS.some((o) => o.value === saved)) {
        setView(saved);
        document.documentElement.dataset.view = saved;
      }
    } catch {}
    // Doosre pages pe grid hi rahe
    return () => delete document.documentElement.dataset.view;
  }, []);

  const change = (value) => {
    setView(value);
    document.documentElement.dataset.view = value;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
  };

  return (
    <div className="tabs !mb-0" role="group" aria-label="View as grid or list">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`tab ${view === option.value ? "active" : ""}`}
          aria-pressed={view === option.value}
          onClick={() => change(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const OPTIONS = [
  { value: "both", label: "Urdu + English" },
  { value: "ur", label: "Urdu" },
  { value: "en", label: "English" },
];
const STORAGE_KEY = "deenhub-lang";

export default function LanguageToggle() {
  const [lang, setLang] = useState("both");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (OPTIONS.some((o) => o.value === saved)) {
        setLang(saved);
        document.documentElement.dataset.lang = saved;
      }
    } catch {}
  }, []);

  const change = (event) => {
    const value = event.target.value;
    setLang(value);
    document.documentElement.dataset.lang = value;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
  };

  return (
    <select className="input !w-auto !py-1 text-sm" value={lang} onChange={change} aria-label="Translation language">
      {OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  );
}

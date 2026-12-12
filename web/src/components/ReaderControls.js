"use client";

import { useEffect, useState } from "react";

const MIN = 0.8;
const MAX = 1.8;
const STEP = 0.1;
const STORAGE_KEY = "deenhub-font-scale";

const apply = (value) => document.documentElement.style.setProperty("--reader-scale", String(value));

/**
 * Ayah par jump aur font size. Font size yaad rakha jata hai (Hadith pages bhi isi ko use karte hain).
 * <ReaderControls ayahCount={286} surah={2} />  — surah na do to sirf font size dikhega.
 */
export default function ReaderControls({ surah, ayahCount }) {
  const [scale, setScale] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = parseFloat(localStorage.getItem(STORAGE_KEY));
      if (saved >= MIN && saved <= MAX) {
        setScale(saved);
        apply(saved);
      }
    } catch {}
  }, []);

  function change(delta) {
    const next = Math.round(Math.min(MAX, Math.max(MIN, scale + delta)) * 10) / 10;
    setScale(next);
    apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {}
  }

  function jump(event) {
    event.preventDefault();
    const value = Number(new FormData(event.currentTarget).get("ayah"));
    if (!Number.isInteger(value) || value < 1 || value > ayahCount) {
      setError(`Enter a number from 1 to ${ayahCount}.`);
      return;
    }
    setError("");
    const id = `ayah-${surah}-${value}`;
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="toolbar">
      {surah ? (
        <form onSubmit={jump} className="flex items-center gap-2">
          <label className="muted text-sm" htmlFor="ayah-jump">Go to ayah</label>
          <input id="ayah-jump" name="ayah" type="number" min="1" max={ayahCount} inputMode="numeric" placeholder={`1-${ayahCount}`} className="input !w-24 !py-1" required />
          <button type="submit" className="btn btn-sm">Go</button>
          {error && <span className="text-sm text-[#ffb4ac]" role="alert">{error}</span>}
        </form>
      ) : (
        <span />
      )}

      <div className="flex items-center gap-2" role="group" aria-label="Text size">
        <button type="button" className="btn btn-sm" onClick={() => change(-STEP)} disabled={scale <= MIN} aria-label="Smaller text">A−</button>
        <span className="muted w-12 text-center text-sm tabular-nums">{Math.round(scale * 100)}%</span>
        <button type="button" className="btn btn-sm" onClick={() => change(STEP)} disabled={scale >= MAX} aria-label="Larger text">A+</button>
      </div>
    </div>
  );
}

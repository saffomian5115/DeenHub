"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Hadith number likho aur seedha us hadith pe jao. <HadithJump book="bukhari" /> */
export default function HadithJump({ book }) {
  const router = useRouter();
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("number")).trim();
    // Kuch hadith ke number 12.2 jaise bhi hain
    if (!/^\d{1,5}(\.\d{1,2})?$/.test(value) || Number(value) <= 0) {
      setError("Enter a valid Hadith number.");
      return;
    }
    setError("");
    router.push(`/hadith/${book}/number/${Number(value)}`);
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
      <label className="muted text-sm" htmlFor={`hadith-jump-${book}`}>Go to Hadith number</label>
      <input id={`hadith-jump-${book}`} name="number" inputMode="decimal" placeholder="e.g. 1" className="input !w-28 !py-1" required />
      <button type="submit" className="btn btn-sm">Go</button>
      {error && <span className="text-sm text-[#ffb4ac]" role="alert">{error}</span>}
    </form>
  );
}

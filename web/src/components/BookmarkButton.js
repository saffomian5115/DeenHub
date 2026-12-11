"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useBookmarks } from "./BookmarksProvider";

/** <BookmarkButton type="ayah" itemKey="2:255" /> */
export default function BookmarkButton({ type, itemKey }) {
  const router = useRouter();
  const { isBookmarked, toggle } = useBookmarks();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const saved = isBookmarked(type, itemKey);

  async function click() {
    setBusy(true);
    setFailed(false);
    const result = await toggle(type, itemKey);
    setBusy(false);
    if (result.needsLogin) {
      const here = window.location.pathname + window.location.search;
      router.push(`/login?callbackUrl=${encodeURIComponent(here)}`);
    } else if (!result.ok) {
      setFailed(true);
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      {failed && <span className="text-xs text-[#ffb4ac]" role="alert">Could not save</span>}
      <button type="button" className={`btn btn-sm ${saved ? "active" : ""}`} onClick={click} disabled={busy} aria-pressed={saved}>
        {saved ? "★ Saved" : "☆ Bookmark"}
      </button>
    </span>
  );
}

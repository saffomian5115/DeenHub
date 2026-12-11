"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

/*
  User ke sare bookmarks aik hi baar load hote hain.
  API contract (/api/bookmarks):
    GET            -> { bookmarks: [{ type, key }] }
    POST   {type, key}  -> 2xx
    DELETE {type, key}  -> 2xx
*/
const BookmarksContext = createContext(null);
const idOf = (type, key) => `${type}|${key}`;

export const useBookmarks = () => useContext(BookmarksContext);

export default function BookmarksProvider({ children }) {
  const { data: session, status } = useSession();
  const userId = session?.user?.id;
  // Kis user ke bookmarks hain, ye bhi saath rakha hai taake logout/login pe purane na dikhen
  const [store, setStore] = useState({ userId: null, ids: new Set() });

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    fetch("/api/bookmarks")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then(({ bookmarks }) => {
        if (!cancelled) setStore({ userId, ids: new Set(bookmarks.map((b) => idOf(b.type, b.key))) });
      })
      .catch((error) => console.error("Bookmarks load nahi huay:", error));
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const isBookmarked = useCallback(
    (type, key) => Boolean(userId) && store.userId === userId && store.ids.has(idOf(type, key)),
    [store, userId]
  );

  /** Returns { ok } ya { needsLogin: true } */
  const toggle = useCallback(
    async (type, key) => {
      if (status !== "authenticated") return { needsLogin: true };

      const id = idOf(type, key);
      const had = isBookmarked(type, key);
      const set = (present) =>
        setStore((prev) => {
          const ids = new Set(prev.userId === userId ? prev.ids : []);
          if (present) ids.add(id);
          else ids.delete(id);
          return { userId, ids };
        });

      set(!had); // pehle screen badlo, fail ho to wapas
      try {
        const res = await fetch("/api/bookmarks", {
          method: had ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type, key }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return { ok: true };
      } catch (error) {
        console.error("Bookmark save nahi hua:", error);
        set(had);
        return { ok: false };
      }
    },
    [status, userId, isBookmarked]
  );

  return <BookmarksContext.Provider value={{ isBookmarked, toggle }}>{children}</BookmarksContext.Provider>;
}

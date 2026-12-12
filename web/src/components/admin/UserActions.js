"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Admin users table ke row actions: block / unblock / delete */
export default function UserActions({ id, name, blocked }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function run(action) {
    if (action === "delete" && !window.confirm(`Delete ${name}? Their bookmarks will also be removed.`)) return;

    setBusy(action);
    setError("");

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Request failed.");
      }
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn btn-sm" disabled={!!busy} onClick={() => run(blocked ? "unblock" : "block")}>
        {blocked ? "Unblock" : "Block"}
      </button>
      <button type="button" className="btn btn-sm btn-danger" disabled={!!busy} onClick={() => run("delete")}>
        Delete
      </button>
      {error && <p className="alert alert-error w-full text-xs" role="alert">{error}</p>}
    </div>
  );
}

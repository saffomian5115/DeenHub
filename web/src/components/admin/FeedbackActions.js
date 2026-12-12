"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Admin feedback card ke actions: resolve / reopen / delete */
export default function FeedbackActions({ id, status }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function run(action) {
    if (action === "delete" && !window.confirm("Delete this message permanently?")) return;

    setBusy(action);
    setError("");

    try {
      const res = await fetch("/api/admin/feedback", {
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
      <button type="button" className="btn btn-sm btn-primary" disabled={!!busy} onClick={() => run(status === "resolved" ? "reopen" : "resolve")}>
        {busy === (status === "resolved" ? "reopen" : "resolve") ? "Saving..." : status === "resolved" ? "Reopen" : "Mark resolved"}
      </button>
      <button type="button" className="btn btn-sm btn-danger" disabled={!!busy} onClick={() => run("delete")}>
        Delete
      </button>
      {error && <p className="alert alert-error w-full text-xs" role="alert">{error}</p>}
    </div>
  );
}

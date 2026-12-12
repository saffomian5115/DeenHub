"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BOOKS } from "@/lib/books";

/*
  Admin ke teeno edit forms aik hi component me.
    <ContentEditor kind="name"  mode="edit" item={{ number, arabic, roman, urdu, english }} />
    <ContentEditor kind="ayah"  mode="edit" item={{ surah, ayah, arabic, urdu, english }} />   (Arabic sirf dikhta hai)
    <ContentEditor kind="hadith" mode="create" item={{ book, chapter }} /> ya mode="edit"
  Ayah me create / delete nahi hota.
*/
const KINDS = {
  name: {
    api: "/api/admin/names",
    list: "/admin/names",
    idFields: ["number"],
    edit: (i) => `/admin/names?edit=${i.number}`,
    fields: [
      { key: "number", label: "Number", type: "number", createOnly: true },
      { key: "arabic", label: "Arabic", rtl: "arabic", required: true },
      { key: "roman", label: "Roman", required: true },
      { key: "urdu", label: "Urdu meaning", rtl: "urdu" },
      { key: "english", label: "English meaning" },
    ],
    canDelete: true,
  },
  ayah: {
    api: "/api/admin/ayahs",
    list: "/admin/ayahs",
    idFields: ["surah", "ayah"],
    edit: (i) => `/admin/ayahs?surah=${i.surah}&ayah=${i.ayah}`,
    fields: [
      { key: "arabic", label: "Arabic (cannot be edited)", rtl: "arabic", readOnly: true, multiline: true },
      { key: "urdu", label: "Urdu translation", rtl: "urdu", multiline: true },
      { key: "english", label: "English translation", multiline: true },
    ],
    canDelete: false,
  },
  hadith: {
    api: "/api/admin/hadith",
    list: "/admin/hadith",
    idFields: ["book", "number"],
    edit: (i) => `/admin/hadith?book=${i.book}&number=${i.number}`,
    fields: [
      { key: "book", label: "Book", type: "book", createOnly: true },
      { key: "number", label: "Hadith number (for example 5 or 12.2)", createOnly: true },
      { key: "chapter", label: "Chapter number", type: "number" },
      { key: "arabic", label: "Arabic", rtl: "arabic", multiline: true },
      { key: "urdu", label: "Urdu translation", rtl: "urdu", multiline: true },
      { key: "english", label: "English translation", multiline: true },
    ],
    canDelete: true,
  },
};

async function send(method, url, payload) {
  try {
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true } : { error: data.error || `Request failed (HTTP ${res.status}).` };
  } catch {
    return { error: "Could not reach the server." };
  }
}

export default function ContentEditor({ kind, mode = "edit", item = {} }) {
  const router = useRouter();
  const config = KINDS[kind];
  const creating = mode === "create";
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }
  const [busy, setBusy] = useState(false);

  const shown = config.fields.filter((f) => creating || !f.createOnly);

  async function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {};
    for (const f of config.fields) {
      if (f.readOnly || (f.createOnly && !creating)) continue;
      values[f.key] = form.get(f.key) ?? "";
    }

    setBusy(true);
    setMessage(null);
    const ids = Object.fromEntries(config.idFields.map((k) => [k, creating ? values[k] : item[k]]));
    const result = await send(creating ? "POST" : "PUT", config.api, creating ? values : { ...ids, ...values });
    setBusy(false);

    if (result.error) return setMessage({ type: "error", text: result.error });
    if (creating) return router.push(config.edit({ ...ids }));
    setMessage({ type: "success", text: "Saved." });
    router.refresh();
  }

  async function remove() {
    if (!window.confirm("Delete this permanently? Its bookmarks will be removed too.")) return;
    setBusy(true);
    setMessage(null);
    const result = await send("DELETE", config.api, Object.fromEntries(config.idFields.map((k) => [k, item[k]])));
    setBusy(false);
    if (result.error) return setMessage({ type: "error", text: result.error });
    router.push(config.list);
    router.refresh();
  }

  return (
    <form className="card form" onSubmit={save}>
      {message && <p className={`alert ${message.type === "error" ? "alert-error" : "alert-success"}`} role="alert">{message.text}</p>}

      {shown.map((f) => {
        const id = `${kind}-${f.key}`;
        const value = item[f.key] ?? "";
        const common = { id, name: f.key, className: `input ${f.rtl ?? ""}`, dir: f.rtl ? "rtl" : "ltr", defaultValue: value };

        return (
          <div key={f.key}>
            <label className="label" htmlFor={id}>{f.label}</label>
            {f.type === "book" ? (
              <select {...common} dir="ltr" required>
                {BOOKS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
              </select>
            ) : f.multiline ? (
              <textarea {...common} readOnly={f.readOnly} rows={f.readOnly ? 3 : 5} maxLength={20000} />
            ) : (
              <input {...common} type={f.type === "number" ? "number" : "text"} min={f.type === "number" ? 0 : undefined} required={f.required || f.createOnly || f.key === "chapter"} maxLength={300} />
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" type="submit" disabled={busy}>{creating ? "Create" : "Save"}</button>
        {!creating && config.canDelete && <button type="button" className="btn btn-danger" onClick={remove} disabled={busy}>Delete</button>}
      </div>
    </form>
  );
}

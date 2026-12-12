"use client";

import { useState } from "react";

const TYPES = [
  { value: "complaint", label: "Complaint" },
  { value: "problem", label: "Problem / bug" },
  { value: "suggestion", label: "Suggestion" },
  { value: "other", label: "Other" },
];

/** /feedback page ka form: user type, subject aur message bhejta hai */
export default function FeedbackForm() {
  const [message, setMessage] = useState(null); // { type, text }
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setMessage(null);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: data.get("type"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Could not send. Please try again.");
      form.reset();
      setMessage({ type: "success", text: "Thank you! Your message has been sent to the admin." });
    } catch (err) {
      setMessage({ type: "error", text: err.message === "Failed to fetch" ? "Could not reach the server." : err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      {message && (
        <p className={`alert ${message.type === "error" ? "alert-error" : "alert-success"}`} role="alert">
          {message.text}
        </p>
      )}

      <div>
        <label className="label" htmlFor="feedback-type">Type</label>
        <select id="feedback-type" name="type" className="input" defaultValue="problem" required>
          {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="feedback-subject">Subject (optional)</label>
        <input id="feedback-subject" name="subject" type="text" placeholder="Short summary, e.g. Audio not playing on Names page" maxLength={120} className="input" />
      </div>

      <div>
        <label className="label" htmlFor="feedback-message">Message</label>
        <textarea
          id="feedback-message"
          name="message"
          placeholder="Describe the issue or your complaint in detail..."
          required
          minLength={5}
          maxLength={5000}
          rows={5}
          className="input"
        />
      </div>

      <div>
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Sending..." : "Send to admin"}
        </button>
      </div>
    </form>
  );
}

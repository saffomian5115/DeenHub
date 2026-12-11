"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.password !== data.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Registration failed.");
      }
      // Account ban gaya, ab seedha login
      const result = await signIn("credentials", { email: data.email, password: data.password, redirect: false });
      router.replace(result?.ok && !result.error ? "/" : "/login");
      router.refresh();
    } catch (err) {
      setBusy(false);
      setError(err.message);
    }
  }

  return (
    <div className="card form-box">
      <h1 className="page-title">Register</h1>
      <p className="page-sub">Create an account to keep bookmarks.</p>
      <form className="form" onSubmit={submit}>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <label>
          <span className="label">Name</span>
          <input className="input" name="name" autoComplete="name" minLength={2} maxLength={60} required />
        </label>
        <label>
          <span className="label">Email</span>
          <input className="input" type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          <span className="label">Password (at least 8 characters)</span>
          <input className="input" type="password" name="password" autoComplete="new-password" minLength={8} maxLength={72} required />
        </label>
        <label>
          <span className="label">Confirm password</span>
          <input className="input" type="password" name="confirm" autoComplete="new-password" required />
        </label>
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Please wait..." : "Create account"}</button>
      </form>
      <p className="muted mt-4 text-sm">
        Already registered? <Link href="/login" className="text-[var(--gold)] underline">Login</Link>
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";

/** Sirf apni hi site ke andar redirect karo */
function safeTarget(callbackUrl) {
  try {
    const url = new URL(callbackUrl || "/", window.location.origin);
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : "/";
  } catch {
    return "/";
  }
}

function LoginForm() {
  const router = useRouter();
  const callbackUrl = useSearchParams().get("callbackUrl");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");

    const result = await signIn("credentials", {
      email: data.get("email"),
      password: data.get("password"),
      redirect: false,
    });

    if (result?.ok && !result.error) {
      router.replace(safeTarget(callbackUrl));
      router.refresh();
      return;
    }
    setBusy(false);
    setError(
      result?.error === "ACCOUNT_BLOCKED"
        ? "This account has been blocked by an admin. Contact the admin if you think this is a mistake."
        : result?.error === "CredentialsSignin"
          ? "Invalid email or password."
          : "Login failed. Check that MongoDB is running."
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      {error && <p className="alert alert-error" role="alert">{error}</p>}
      <label>
        <span className="label">Email</span>
        <input className="input" type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        <span className="label">Password</span>
        <input className="input" type="password" name="password" autoComplete="current-password" required />
      </label>
      <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Please wait..." : "Login"}</button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="card form-box">
      <h1 className="page-title">Login</h1>
      <p className="page-sub">Login to save and view your bookmarks.</p>
      <Suspense fallback={<p className="muted">Loading...</p>}>
        <LoginForm />
      </Suspense>
      <p className="muted mt-4 text-sm">
        No account? <Link href="/register" className="text-[var(--gold)] underline">Register</Link>
      </p>
    </div>
  );
}

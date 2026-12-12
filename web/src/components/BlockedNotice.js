"use client";

import { signOut } from "next-auth/react";

/** Blocked user ko poori site ki jagah yehi screen milti hai (root layout se). */
export default function BlockedNotice({ email }) {
  return (
    <main className="container-page">
      <div className="card form-box mt-16 text-center">
        <h1 className="page-title">Account blocked</h1>
        <p className="page-sub">
          {email} has been blocked by an admin, so DeenHub can not be used with this account.
          If you think this is a mistake, contact the admin.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => signOut({ callbackUrl: "/login" })}>
          Log out
        </button>
      </div>
    </main>
  );
}

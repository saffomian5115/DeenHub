"use client";

export default function ErrorPage({ reset }) {
  return (
    <div className="empty">
      <h1 className="page-title">Something went wrong</h1>
      <p className="my-3">Please check that the MongoDB service is running, then try again.</p>
      <button type="button" className="btn" onClick={() => reset()}>Try again</button>
    </div>
  );
}

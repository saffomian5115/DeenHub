import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty">
      <h1 className="page-title">Page not found</h1>
      <p className="my-3">The page you are looking for does not exist.</p>
      <Link href="/" className="btn">Go to home</Link>
    </div>
  );
}

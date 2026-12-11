import Link from "next/link";

/** Example: <Pagination page={2} totalPages={10} basePath="/search" params={{ q: "sabr" }} /> */
export default function Pagination({ page, totalPages, basePath, params = {} }) {
  if (totalPages <= 1) return null;

  const href = (target) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value));
    if (target > 1) query.set("page", String(target));
    const text = query.toString();
    return text ? `${basePath}?${text}` : basePath;
  };

  const pages = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, totalPages])]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  return (
    <nav className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Pages">
      {page > 1 && <Link className="btn btn-sm" href={href(page - 1)}>Previous</Link>}
      {pages.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - pages[i - 1] > 1 && <span className="muted">…</span>}
          <Link className={`btn btn-sm ${n === page ? "active" : ""}`} href={href(n)} aria-current={n === page ? "page" : undefined}>
            {n}
          </Link>
        </span>
      ))}
      {page < totalPages && <Link className="btn btn-sm" href={href(page + 1)}>Next</Link>}
    </nav>
  );
}

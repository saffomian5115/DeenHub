import Pagination from "@/components/Pagination";
import FeedbackActions from "@/components/admin/FeedbackActions";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Feedback from "@/models/Feedback";

export const metadata = { title: "Feedback" };
export const dynamic = "force-dynamic";

const PER_PAGE = 20;
const TYPES = { complaint: "Complaint", problem: "Problem", suggestion: "Suggestion", other: "Other" };
const STATUSES = ["new", "resolved"];

export default async function AdminFeedbackPage({ searchParams }) {
  await requireAdmin("/admin/feedback");
  const params = await searchParams;
  const status = STATUSES.includes(params.status) ? params.status : "new";

  await connectDB();
  const [newCount, resolvedCount] = await Promise.all([
    Feedback.countDocuments({ status: "new" }),
    Feedback.countDocuments({ status: "resolved" }),
  ]);

  const total = status === "new" ? newCount : resolvedCount;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(totalPages, Math.max(1, parseInt(params.page, 10) || 1));
  const items = await Feedback.find({ status })
    .sort({ createdAt: -1 })
    .skip((page - 1) * PER_PAGE)
    .limit(PER_PAGE)
    .lean();

  return (
    <>
      <p className="page-sub mt-4">
        {newCount} new message{newCount === 1 ? "" : "s"} waiting. Mark a message resolved once you have dealt with it.
      </p>

      <nav className="tabs" aria-label="Feedback status">
        <a href="/admin/feedback?status=new" className={`tab ${status === "new" ? "active" : ""}`}>New ({newCount})</a>
        <a href="/admin/feedback?status=resolved" className={`tab ${status === "resolved" ? "active" : ""}`}>Resolved ({resolvedCount})</a>
      </nav>

      {items.length === 0 ? (
        <div className="empty card">
          <p>No {status} messages right now.</p>
        </div>
      ) : (
        <div className="stack">
          {items.map((item) => (
            <article key={item._id.toString()} className="card">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge">{TYPES[item.type] ?? item.type}</span>
                <span className="font-semibold">{item.name}</span>
                <span className="muted text-sm">{item.email}</span>
                <span className="muted text-sm">{new Date(item.createdAt).toLocaleString("en-GB", { timeZone: "UTC" })}</span>
              </div>
              {item.subject && <h3 className="mt-2 font-semibold text-[var(--gold)]">{item.subject}</h3>}
              <p className="mt-2 whitespace-pre-wrap">{item.message}</p>
              <div className="mt-3">
                <FeedbackActions id={item._id.toString()} status={item.status} />
              </div>
            </article>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} basePath="/admin/feedback" params={{ status }} />
    </>
  );
}

import Pagination from "@/components/Pagination";
import UserActions from "@/components/admin/UserActions";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export const metadata = { title: "Users" };
export const dynamic = "force-dynamic";

const PER_PAGE = 25;

export default async function AdminUsersPage({ searchParams }) {
  const admin = await requireAdmin("/admin/users");
  await connectDB();

  const total = await User.countDocuments();
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(totalPages, Math.max(1, parseInt((await searchParams).page, 10) || 1));
  const users = await User.find()
    .select("name email role blocked createdAt")
    .sort({ createdAt: -1 })
    .skip((page - 1) * PER_PAGE)
    .limit(PER_PAGE)
    .lean();

  return (
    <>
      <p className="page-sub mt-4">{total} registered user{total === 1 ? "" : "s"}</p>
      <div className="card table-wrap">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map((u) => {
              const id = u._id.toString();
              return (
                <tr key={id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className="badge">{u.role}</span></td>
                  <td>{u.blocked ? <span className="badge">Blocked</span> : <span className="muted">Active</span>}</td>
                  <td>{new Date(u.createdAt).toLocaleDateString("en-GB", { timeZone: "UTC" })}</td>
                  <td>
                    {id === admin.id
                      ? <span className="muted text-sm">You</span>
                      : <UserActions id={id} name={u.name} blocked={!!u.blocked} />}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} basePath="/admin/users" />
    </>
  );
}

import Pagination from "@/components/Pagination";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export const metadata = { title: "Users" };
export const dynamic = "force-dynamic";

const PER_PAGE = 25;

export default async function AdminUsersPage({ searchParams }) {
  await requireAdmin("/admin/users");
  await connectDB();

  const total = await User.countDocuments();
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(totalPages, Math.max(1, parseInt((await searchParams).page, 10) || 1));
  const users = await User.find().sort({ createdAt: -1 }).skip((page - 1) * PER_PAGE).limit(PER_PAGE).lean();

  return (
    <>
      <p className="page-sub mt-4">{total} registered user{total === 1 ? "" : "s"}</p>
      <div className="card table-wrap">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id.toString()}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className="badge">{u.role}</span></td>
                <td>{new Date(u.createdAt).toLocaleDateString("en-GB", { timeZone: "UTC" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} basePath="/admin/users" />
    </>
  );
}

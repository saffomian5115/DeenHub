import NamesPlayer from "@/components/NamesPlayer";
import ViewToggle from "@/components/ViewToggle";
import { connectDB } from "@/lib/db";
import Name from "@/models/Name";

export const metadata = { title: "99 Names of Allah" };
// Har request pe database se parho, taake admin ki tabdeeli foran nazar aaye
export const dynamic = "force-dynamic";

export default async function NamesPage() {
  await connectDB();
  const names = await Name.find().sort({ number: 1 }).select("-_id number arabic roman urdu english audioStart audioEnd").lean();

  return (
    <>
      <div className="text-center">
        <h1 className="page-title">Asma-ul-Husna</h1>
        <p className="page-sub">The 99 beautiful Names of Allah</p>
        <div className="mb-2 flex justify-center">
          <ViewToggle />
        </div>
      </div>

      {names.length ? (
        <NamesPlayer names={names} />
      ) : (
        <p className="empty">No Names found. Run: npm run seed:names</p>
      )}
    </>
  );
}

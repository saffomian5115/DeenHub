import FeedbackForm from "@/components/FeedbackForm";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Feedback" };

export default async function FeedbackPage() {
  const user = await requireUser("/feedback");

  return (
    <>
      <h1 className="page-title">Feedback</h1>
      <p className="page-sub">
        Found a problem, noticed a wrong translation, or want to complain/suggest something? Send it here — the admin will
        read it on the admin panel. Sent as {user.name} ({user.email}).
      </p>
      <FeedbackForm />
    </>
  );
}

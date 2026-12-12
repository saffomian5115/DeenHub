import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { cleanText, readJson } from "@/lib/adminApi";
import Feedback, { FEEDBACK_TYPES } from "@/models/Feedback";

const fail = (error, status = 400) => NextResponse.json({ error }, { status });

// Login user feedback/complaint bhejta hai; admin /admin/feedback par parhta hai
export async function POST(request) {
  const user = await getUser();
  if (!user) return fail("Login required.", 401);
  if (user.blocked) return fail("Account blocked.", 403);

  const body = (await readJson(request)) ?? {};
  const type = FEEDBACK_TYPES.includes(body.type) ? body.type : "problem";
  const subject = cleanText(body.subject, 120);
  const text = cleanText(body.message, 5000);

  if (subject === null) return fail("Subject is too long.");
  if (text === null || text.length < 5) return fail("Please write a message (at least 5 characters).");

  await Feedback.create({
    userId: user.id,
    name: user.name,
    email: user.email,
    type,
    subject: subject ?? "",
    message: text,
    status: "new",
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}

import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { adminOrError, fail, readJson } from "@/lib/adminApi";
import Feedback from "@/models/Feedback";

const ACTIONS = ["resolve", "reopen", "delete"];

/** Admin feedback page se: { id, action: "resolve" | "reopen" | "delete" } */
export async function POST(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action;

  if (!mongoose.isValidObjectId(id)) return fail("Invalid message.");
  if (!ACTIONS.includes(action)) return fail("Unknown action.");

  const item = await Feedback.findById(id).select("status").lean();
  if (!item) return fail("Message not found.", 404);

  if (action === "delete") {
    await Feedback.deleteOne({ _id: id });
    return NextResponse.json({ ok: true });
  }

  const status = action === "resolve" ? "resolved" : "new";
  if (item.status !== status) await Feedback.updateOne({ _id: id }, { $set: { status } });
  return NextResponse.json({ ok: true, status });
}

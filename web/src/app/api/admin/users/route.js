import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { adminOrError, fail, readJson } from "@/lib/adminApi";
import User from "@/models/User";
import Bookmark from "@/models/Bookmark";
import Feedback from "@/models/Feedback";

const ACTIONS = ["block", "unblock", "delete"];

/** Admin users page se: { id, action: "block" | "unblock" | "delete" } */
export async function POST(request) {
  const { user, error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action;

  if (!mongoose.isValidObjectId(id)) return fail("Invalid user.");
  if (!ACTIONS.includes(action)) return fail("Unknown action.");
  if (id === user.id) return fail("You cannot block or delete your own account.");

  const target = await User.findById(id).select("blocked").lean();
  if (!target) return fail("User not found.", 404);

  if (action === "delete") {
    await User.deleteOne({ _id: id });
    await Bookmark.deleteMany({ userId: id }); // deleted user ke bookmarks bhi
    await Feedback.deleteMany({ userId: id }); // aur unke feedback messages bhi
    return NextResponse.json({ ok: true });
  }

  const blocked = action === "block";
  await User.updateOne({ _id: id }, { $set: { blocked } });
  return NextResponse.json({ ok: true, blocked });
}

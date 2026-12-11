import mongoose from "mongoose";
import { BOOKMARK_TYPES } from "../lib/keys.js";

const schema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: BOOKMARK_TYPES, required: true },
    key: { type: String, required: true },
  },
  { timestamps: true }
);

schema.index({ userId: 1, type: 1, key: 1 }, { unique: true });

export default mongoose.models.Bookmark || mongoose.model("Bookmark", schema);

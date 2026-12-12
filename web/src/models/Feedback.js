import mongoose from "mongoose";

export const FEEDBACK_TYPES = ["complaint", "problem", "suggestion", "other"];
export const FEEDBACK_STATUSES = ["new", "resolved"];

const schema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true, maxlength: 60 }, // likhne wale waqt ka snapshot
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    type: { type: String, enum: FEEDBACK_TYPES, default: "problem", index: true },
    subject: { type: String, trim: true, maxlength: 120, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: FEEDBACK_STATUSES, default: "new", index: true },
  },
  { timestamps: true }
);

export default mongoose.models.Feedback || mongoose.model("Feedback", schema);

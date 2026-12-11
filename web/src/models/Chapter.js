import mongoose from "mongoose";

const schema = new mongoose.Schema({
  book: { type: String, required: true },
  number: { type: Number, required: true },
  nameEnglish: { type: String, default: "" },
  firstHadith: { type: Number, default: null },
  lastHadith: { type: Number, default: null },
});

schema.index({ book: 1, number: 1 }, { unique: true });

export default mongoose.models.Chapter || mongoose.model("Chapter", schema);

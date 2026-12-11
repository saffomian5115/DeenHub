import mongoose from "mongoose";

const schema = new mongoose.Schema({
  book: { type: String, required: true },
  chapter: { type: Number, required: true },
  // Data me 12.2 jaise number bhi hain, is liye integer ki pabandi nahi
  number: { type: Number, required: true },
  arabic: { type: String, default: "" },
  urdu: { type: String, default: "" },
  english: { type: String, default: "" },
  grades: [{ _id: false, name: String, grade: String }],
  searchAr: { type: String, default: "" },
  searchUr: { type: String, default: "" },
  searchEn: { type: String, default: "" },
});

schema.index({ book: 1, number: 1 }, { unique: true });
schema.index({ book: 1, chapter: 1, number: 1 });

export default mongoose.models.Hadith || mongoose.model("Hadith", schema);

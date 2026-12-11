import mongoose from "mongoose";

const schema = new mongoose.Schema({
  number: { type: Number, required: true, unique: true },
  arabic: { type: String, required: true },
  roman: { type: String, required: true },
  urdu: { type: String, default: "" },
  english: { type: String, default: "" },
  // Audio file me is naam ka hissa (seconds). null = audio nahi.
  audioStart: { type: Number, default: null },
  audioEnd: { type: Number, default: null },
  searchAr: { type: String, default: "" },
  searchUr: { type: String, default: "" },
  searchEn: { type: String, default: "" },
});

export default mongoose.models.Name || mongoose.model("Name", schema);

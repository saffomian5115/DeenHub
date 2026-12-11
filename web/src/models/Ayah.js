import mongoose from "mongoose";

const schema = new mongoose.Schema({
  surah: { type: Number, required: true },
  ayah: { type: Number, required: true },
  arabic: { type: String, required: true },
  urdu: { type: String, default: "" },
  english: { type: String, default: "" },
  searchAr: { type: String, default: "" },
  searchUr: { type: String, default: "" },
  searchEn: { type: String, default: "" },
});

schema.index({ surah: 1, ayah: 1 }, { unique: true });

export default mongoose.models.Ayah || mongoose.model("Ayah", schema);

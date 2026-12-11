import mongoose from "mongoose";

const schema = new mongoose.Schema({
  number: { type: Number, required: true, unique: true },
  nameArabic: { type: String, required: true },
  nameEnglish: { type: String, required: true },
  meaningEnglish: { type: String, default: "" },
  revelation: { type: String, default: "" },
  ayahCount: { type: Number, required: true },
});

export default mongoose.models.Surah || mongoose.model("Surah", schema);

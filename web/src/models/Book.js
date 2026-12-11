import mongoose from "mongoose";

const schema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  nameArabic: { type: String, default: "" },
  nameUrdu: { type: String, default: "" },
  order: { type: Number, required: true },
  hadithCount: { type: Number, default: 0 },
});

export default mongoose.models.Book || mongoose.model("Book", schema);

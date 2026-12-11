import mongoose from "mongoose";

// Next.js dev mode me files baar baar reload hoti hain, is liye connection global pe cache hota hai.
const cache = (globalThis.mongooseCache ??= { promise: null });

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI set nahi hai. .env.local check karo.");

  cache.promise ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .catch((error) => {
      cache.promise = null;
      throw error;
    });

  return cache.promise;
}

// 99 Names ko database me dalta hai. Dobara chalana safe hai (naye record nahi bante).
// Dhyan: dobara chalane se admin panel wali tabdeeliyan data/names.js se overwrite ho jayengi.
// Chalane ka tareeqa:  npm run seed:names
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db.js";
import { buildSearch } from "../src/lib/normalize.js";
import Name from "../src/models/Name.js";
import { NAMES } from "../data/names.js";

try {
  await connectDB();
  await Name.init();
  await Name.bulkWrite(
    NAMES.map((name) => ({
      updateOne: {
        filter: { number: name.number },
        update: { $set: { ...name, ...buildSearch(name) } },
        upsert: true,
      },
    }))
  );
  console.log(`Done: database me ${await Name.countDocuments()} Names hain.`);
} catch (error) {
  console.error("Error:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

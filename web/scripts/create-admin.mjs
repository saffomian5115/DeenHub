// Admin account banata hai, ya mojooda user ko admin bana deta hai.
// Chalane ka tareeqa:  npm run admin
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../src/lib/db.js";
import User from "../src/models/User.js";

const rl = createInterface({ input: stdin, output: stdout });

async function askPassword() {
  const password = await rl.question("Password (8 se 72 characters): ");
  if (password.length < 8 || Buffer.byteLength(password) > 72) throw new Error("Password 8 se 72 characters ka hona chahiye.");
  return password;
}

try {
  await connectDB();
  const email = (await rl.question("Admin email: ")).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Email sahi nahi hai.");

  const user = await User.findOne({ email });
  if (user) {
    user.role = "admin";
    await user.save();
    console.log(`${email} ab admin hai (password wahi purana). Logout karke dobara login karo.`);
  } else {
    const name = (await rl.question("Name: ")).trim();
    const passwordHash = await bcrypt.hash(await askPassword(), 10);
    await User.create({ name, email, passwordHash, role: "admin" });
    console.log(`Admin account ban gaya: ${email}`);
  }
} catch (error) {
  console.error("Error:", error.message);
  process.exitCode = 1;
} finally {
  rl.close();
  await mongoose.disconnect();
}

import mongoose from "mongoose";
import { User } from "../models/user.model.js";
import dotenv from "dotenv";

dotenv.config();

async function migrate() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB ✅");

  // Add isVerified=false for users where it's missing
  const result = await User.updateMany(
    { isVerified: { $exists: false } },
    { $set: { isVerified: false } }
  );

  console.log(`Updated ${result.modifiedCount} users with isVerified=false ✅`);

  await mongoose.disconnect();
}

migrate().catch((err) => {
  console.error("Migration failed ❌", err);
  process.exit(1);
});

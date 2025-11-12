import mongoose from "mongoose";
import dotenv from "dotenv";
import { News } from "../models/newsarticles.model.js";

dotenv.config({ path: "../../.env" })


async function migrate() {
  console.log("MONGO_URI =", process.env.MONGO_URI);
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB ✅");

  // Mapping old categories to new ones
  const categoryMap = {
    "news/politics": "news",
    "movies & ott": "entertainment",
    "fashion/lifestyle":"lifestyle",
    "health/fitness":"health",
    "business & finance":"finance"
  };

  // Run all updates in parallel
  const results = await Promise.all([
    News.updateMany(
      { category: "news/politics" },
      { $set: { category: categoryMap["news/politics"] } }
    ),
    News.updateMany(
      { category: "movies & ott" },
      { $set: { category: categoryMap["movies & ott"] } }
    ),
    News.updateMany(
      { category: "fashion/lifestyle" },
      { $set: { category: categoryMap["fashion/lifestyle"] } }
    ),
    News.updateMany(
      { category: "health/fitness" },
      { $set: { category: categoryMap["health/fitness"] } }
    ),
    News.updateMany(
      { category: "business & finance" },
      { $set: { category: categoryMap["business & finance"] } }
    ),
  ]);

  console.log(`
✅ Migration complete!
- Updated ${results[0].modifiedCount} articles from "news/politics" → "news"
- Updated ${results[1].modifiedCount} articles from "movies&ott" → "entertainment"
- Updated ${results[2].modifiedCount} articles from "fashion/lifestyle" -> "Lifestyle"
- Updated ${results[3].modifiedCount} articles from "health/fitness" -> "health"
- Updated ${results[4].modifiedCount} articles from "business/finance" -> "finance"
  `);

  await mongoose.disconnect();
  console.log("Disconnected from MongoDB 📴");
}

migrate().catch((err) => {
  console.error("Migration failed ❌", err);
  process.exit(1);
});

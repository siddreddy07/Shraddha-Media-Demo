import mongoose from "mongoose";
import { User } from "../models/user.model.js";
import { News } from "../models/newsarticles.model.js";
import dotenv from "dotenv";

dotenv.config();

async function migrate() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB ✅");

  const users = await User.find();

  for (const user of users) {
    if (user.news && user.news.length > 0) {
      console.log(`Linking ${user.news.length} news to ${user.username}`);

      await News.updateMany(
        { _id: { $in: user.news.map(id => new mongoose.Types.ObjectId(id)) } },
        { $set: { user_id: user._id } }
      );
    } else {
      console.log(`No news found for ${user.username}`);
    }
  }

  console.log("Migration complete ✅");
  await mongoose.disconnect();
}

migrate().catch((err) => {
  console.error("Migration failed ❌", err);
  process.exit(1);
});

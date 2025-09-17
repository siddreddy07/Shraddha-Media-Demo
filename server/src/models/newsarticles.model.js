import mongoose from "mongoose";


const newsArticleSchema = new mongoose.Schema({
     title: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    date: { type: Date, default: Date.now },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "news/politics",
        "movies & ott",
        "sports",
        "fashion/lifestyle",
        "business & finance",
        "health/fitness",
        "editorial"
      ],
      default: "news/politics",
      index: true
    },
     user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
     trending: { type: Boolean, default: false }
},{timestamps:true})




export const News = mongoose.model("News",newsArticleSchema)
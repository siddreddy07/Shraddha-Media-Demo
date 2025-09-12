import { deleteImage } from "../helpers/upload.js";
import { News } from "../models/newsarticles.model.js";
import { User } from "../models/user.model.js";
import { uploadfile } from "./user.controller.js";
import {connectDb} from '../config/connectDb.js'
import { onCamera } from "../models/oncamera.model.js";


export const readArtcile = async (req, res) => {

    try {

        await connectDb()

        const { id } = req.params;

        console.log(id)

        const article = await News.findById(id).populate("user_id","username")

        if(!article) {
            return res.status(404).json({ message: "Article not found" });
        }

        let previousArticles = await News.find({category: article.category,
            createdAt:{$lt:article.createdAt}}).sort({createdAt:-1}).limit(3).populate("user_id","username");

            console.log(previousArticles)

            console.log(article)

            return res.status(200).json({currentarticle: article, previousArticles});


    } catch (error) {

        console.error("Error in readArtcile:", error);
        return res.status(500).json({ message: "Internal server error" });
    }   


}

function getPublicIdFromUrl(url) {
  const parts = url.split('/');
  const fileName = parts.pop(); // e.g. kewdcswyviblykowqair.jpg
  const publicIdWithVersion = parts.pop(); // e.g. v1754848574
  const publicId = fileName.split('.')[0]; // remove extension
  return publicId;
}



export const getArticleByCategory = async (req, res) => {
  const category = req.query.category?.toLowerCase();
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  try {
    // Build filter
    await connectDb()
    const filter = category ? { category } : {};

    // 1️⃣ Get latest articles first (priority)
    const latestArticles = await News.find(filter)
      .sort({ createdAt: -1 })
      .populate("user_id", "username");

    // 2️⃣ Get trending articles but exclude those already in latest
    const latestIds = new Set(latestArticles.map(a => a._id.toString()));
    const trendingArticles = await News.find({
      ...filter,
      trending: true,
      _id: { $nin: Array.from(latestIds) }
    })
      .sort({ createdAt: -1 })
      .populate("user_id", "username");

    // 3️⃣ Merge latest + trending (latest first)
    const allArticles = [...latestArticles, ...trendingArticles];

    // 4️⃣ Pagination indexes
    const start = (page - 1) * limit;
    const end = start + limit;

    // 5️⃣ Get top 4 for "latest" section
    const latest = allArticles.slice(start, start + 4);

    // 6️⃣ Get next 11 for "categories"
    const latestSet = new Set(latest.map(a => a._id.toString()));
    const remainingArticles = allArticles
      .filter(a => !latestSet.has(a._id.toString()))
      .slice(0, 11);

    // 7️⃣ Format articles
    const formatArticle = (article) => ({
      id: article._id,
      title: article.title,
      image: article.image,
      date: article.date,
      description: article.description,
      category: article.category,
      trending: article.trending,
      user: article.user_id?.username || null
    });

    // 8️⃣ Group remainingArticles by category
    const categories = {};
    remainingArticles.forEach(article => {
      const cat = article.category;
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(formatArticle(article));
    });

    // 9️⃣ Total pages
    const totalPages = Math.ceil(allArticles.length / limit);

    return res.status(200).json({
      success: true,
      data: {
        latest: latest.map(formatArticle),
        categories,
        currentPage: page,
        totalPages
      }
    });

  } catch (error) {
    console.error("Error fetching articles:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};



export const getCategoryNews = async (req, res) => {
  try {
    const {id} = req.userId;
    const { category } = req.params;

    
        await connectDb()

    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const user = await User.findById(id)
      .populate({
        path: "news", // must match your schema field name
        match: { category }, 
        select: "title image description category trending createdAt" 
      })
      .select("news");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const articles = user.news || [];

    if (articles.length === 0) {
      return res.status(200).json({
        category,
        count: 0,
        articles: [],
        message: "No news found for this category"
      });
    }

    res.status(200).json({
      category,
      count: articles.length,
      articles
    });

  } catch (error) {
    console.error("Error fetching category news:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const editArticle = async (req, res) => {
  try {
    
        await connectDb()
    const { id } = req.params;
    const { title, image, description, trending, category } = req.body;
    const uploadedFilePath = req?.file?.path;

    const news = await News.findById(id);
    if (!news) {
      return res.status(404).json({ success: false, message: "No News Article Found" });
    }

    let newImage = news.image;

    if (uploadedFilePath) {
       if (news.image && news.image.includes("deiiozl5e")) {
        
        const publicid = getPublicIdFromUrl(news.image)
        await deleteImage(publicid);
        const img = await uploadfile(uploadedFilePath)
        newImage = img
      }
    } else if (image && image.trim() !== news.image.trim()) {
      if (news.image && news.image.includes("deiiozl5e")) {
        
        const publicid = getPublicIdFromUrl(news.image)
        await deleteImage(publicid);
        newImage = image;
      }
    }

    news.title = title || news.title;
    news.image = newImage;
    news.description = description || news.description;
    news.trending = trending !== undefined ? trending : news.trending;
    news.category = category || news.category;

    await news.save();

    return res.status(200).json({ success: true, message: "News article updated", news });

  } catch (error) {
    console.error("Error in News Edit:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};



export const deleteArticle = async (req, res) => {
  try {
    
        await connectDb()
    const {id} = req.userId;
    const {articleId} = req.params;
    console.log(articleId)

    const article = await News.findById(articleId);
    if (!article) {
      return res.status(404).json({ success: false, message: "Article not found" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    console.log(user)

    if (!user.news.includes(articleId)) {
      return res.status(403).json({ success: false, message: "Unauthorized to delete this article" });
    }

    if (article.image && article.image.includes("deiiozl5e")) {
       
        const publicid = getPublicIdFromUrl(article.image)
        
      await deleteImage(publicid);
    }

    await News.findByIdAndDelete(articleId);

    user.news = user.news.filter(id => id.toString() !== articleId);
    await user.save();

    res.json({ success: true, message: "Article deleted successfully" });

  } catch (error) {
    console.error("Error deleting article:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getLatestTrendingAndOthers = async (req, res) => {
  try {

    
        await connectDb()

    // 1️⃣ Get top 4 latest TRENDING news only
    let trendingNews = await News.find({ trending: true })
      .sort({ createdAt: -1 }) // strictly latest first
      .limit(4)
      .select('title description image category trending createdAt')
      .populate("user_id", "username");

    const trendingIds = trendingNews.map(n => n._id);

    // 2️⃣ Get all categories
    const categories = await News.distinct('category');

    // 3️⃣ For each category, get latest news (trending or non-trending) except top 4 global trending
    const nonTrendingByCategory = {};
    for (let category of categories) {
      const news = await News.find({
        category,
        _id: { $nin: trendingIds } // exclude only top 4 trending
      })
        .sort({ createdAt: -1 })
        .limit(4)
        .select('title description image category trending createdAt')
        .populate("user_id", "username");

      nonTrendingByCategory[category] = news;
    }

    console.log('Trending:', trendingNews);
    console.log('Category-wise news:', nonTrendingByCategory);

    const videos = await onCamera.find()
                                .sort({createdAt:-1})
                                .limit(5)
                                .populate("user_id")

    res.json({
      success: true,
      trendingNews,
      nonTrendingByCategory,
      oncameravideos:videos
    });
  } catch (error) {
    console.error('Error fetching news dashboard:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};













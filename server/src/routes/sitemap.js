import express from "express";
import dotenv from 'dotenv'
import { News } from "../models/newsarticles.model.js";

dotenv.config()

const router = express.Router();
const BASE_URL = process.env.BASE_URL || "http://localhost:8000"; // 🔁 change this to your real domain

const createSlug = (text = "") => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")  // remove punctuation
    .trim()
    .replace(/\s+/g, "-");     // spaces to dashes
};

// Helper to clean category names for URLs
const formatCategory = (name) =>
  name.toLowerCase().replace(/\s+/g, "-").replace(/\//g, "");

router.get("/sitemap.xml", async (req, res) => {
  try {
    // Fetch all articles from DB
    const articles = await News.find().lean();
    console.log("🧠 Total articles found:", articles.length);
    // Extract unique categories
    const categorySet = new Set();
    articles.forEach((a) => {
      if (a.category) categorySet.add(formatCategory(a.category));
    });
    const categories = Array.from(categorySet);

    // Build all URLs
    const urls = [
      { loc: `${BASE_URL}/`, priority: 1.0 },

      // Category pages
      ...categories.map((cat) => ({
        loc: `${BASE_URL}/category/${cat}`,
        priority: 0.8
      })),

      // Article pages
      ...articles.map((a) => ({
  loc: `${BASE_URL}/article/${createSlug(a.title)}`,
  lastmod: a.updatedAt || a.createdAt,
  priority: 0.6
}))
    ];

    // Construct XML
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `<url>
  <loc>${url.loc}</loc>
  ${url.lastmod ? `<lastmod>${new Date(url.lastmod).toISOString()}</lastmod>` : ""}
  <priority>${url.priority}</priority>
</url>`
  )
  .join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(xml);
  } catch (err) {
    console.error("❌ Sitemap generation error:", err);
    res.status(500).send("Error generating sitemap");
  }
});

export default router;

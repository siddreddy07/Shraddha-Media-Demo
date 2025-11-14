import express from "express";
import { News } from "../../models/newsarticles.model.js";

const router = express.Router();
const BASE_URL = process.env.BASE_URL;

const createSlug = (text = "") =>
  text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");

router.get("/sitemap-posts.xml", async (req, res) => {
  try {
    const articles = await News.find().lean();

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${articles
  .map(
    (a) => `<url>
  <loc>${BASE_URL}/article/${createSlug(a.title)}</loc>
  <lastmod>${new Date(a.updatedAt || a.createdAt).toISOString()}</lastmod>
  <priority>0.9</priority>
</url>`
  )
  .join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(xml);
  } catch (err) {
    res.status(500).send("Error generating post sitemap");
  }
});

export default router;

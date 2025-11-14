import express from "express";
import { News } from "../../models/newsarticles.model.js";

const router = express.Router();
const BASE_URL = process.env.BASE_URL;

// Create SEO slug
const createSlug = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

router.get("/news-sitemap.xml", async (req, res) => {
  try {
    // Only last 48 hours
    const cutoff = new Date(Date.now() - 48 * 60 * 60 * 1000);

    // Fetch only title + createdAt
    const articles = await News.find(
      { createdAt: { $gte: cutoff } },
      { title: 1, createdAt: 1 }
    ).lean();

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">

${articles
  .map(
    (a) => `<url>
  <loc>${BASE_URL}/article/${createSlug(a.title)}</loc>

  <news:news>
    <news:publication>
      <news:name>Your Site Name</news:name>
      <news:language>en</news:language>
    </news:publication>

    <news:publication_date>${new Date(a.createdAt).toISOString()}</news:publication_date>
    <news:title><![CDATA[${a.title}]]></news:title>
  </news:news>
</url>`
  )
  .join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(xml);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating Google News sitemap");
  }
});

export default router;

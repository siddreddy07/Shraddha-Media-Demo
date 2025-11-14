import express from "express";
import { News } from "../../models/newsarticles.model.js";

const router = express.Router();
const BASE_URL = process.env.BASE_URL;

// Helper to format category slug
const formatCategory = (name = "") =>
  name.toLowerCase().replace(/\s+/g, "-").replace(/\//g, "");

router.get("/sitemap.xml", async (req, res) => {
  try {
    // ====================================
    //  FETCH UNIQUE CATEGORIES FROM DB
    // ====================================
    const articles = await News.find().lean();

    const categorySet = new Set();
    articles.forEach((a) => {
      if (a.category) categorySet.add(formatCategory(a.category));
    });

    const categoryPages = [...categorySet].map(
      (cat) => `${BASE_URL}/category/${cat}`
    );

    // ====================================
    //  STATIC PAGES
    // ====================================
    const staticPages = [
      `${BASE_URL}/`,
      `${BASE_URL}/about-us`,
      `${BASE_URL}/contact-us`,
    ];

    // REFERENCE PAGES

    // ====================================
    //  POLICY PAGES (your real frontend URLs)
    // ====================================
    const policyPages = [
      "/privacy-policy",
      "/cookie-policy",
      "/editorial-guidelines",
      "/fact-checking-policy",
      "/corrections-policy",
      "/advertising-policy",
      "/dmca-copyright-policy",
      "/ethics-policy",
      "/disclaimer",
      "/owner-disclaimer",
      "/comment-policy",
      "/accessibility-statement",
      "/submission-guidelines",
      "/grievance-redressal-policy",
    ].map((p) => `${BASE_URL}${p}`);

    // ====================================
    //  SITEMAP REFERENCES
    // ====================================
    const referenceSitemaps = [
      `${BASE_URL}/sitemap-posts.xml`,
      `${BASE_URL}/news-sitemap.xml`,
    ];

    // Combine all
    const urls = [
      ...staticPages,
      ...policyPages,
      ...categoryPages,
      ...referenceSitemaps,
    ];

    // ====================================
    // XML Generation
    // ====================================
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `<url>
  <loc>${loc}</loc>
</url>`
  )
  .join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(xml);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating main sitemap");
  }
});

export default router;

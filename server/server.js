import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import userRoutes from "./src/routes/user.routes.js";
import newsRoutes from "./src/routes/news.routes.js";
import oncameraRoutes from "./src/routes/oncamera.routes.js";
import sitemapMain from "./src/routes/sitemaps/sitemap-main.js";
import sitemapPosts  from "./src/routes/sitemaps/sitemap-posts.js";
import sitemapNews  from "./src/routes/sitemaps/news-sitemap.js";

import { connectDb } from "./src/config/connectDb.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🧠 Middleware
app.use(express.json());
app.use(cookieParser());
connectDb();

console.log("filename : ", __filename);
console.log("dirname : ", __dirname);

// 🧠 CORS setup
// const allowedOrigins = [
//   "https://shraddh-media-frontend.netlify.app",
//   "https://shraddhamedia.com",
//   "https://www.shraddhamedia.com",
//   "http://localhost:5173",
// ];

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

// ✅ Health check
app.get("/ping", (req, res) => res.status(200).send("alive"));

// ✅ API routes FIRST (before static files)
app.use("/api/auth", userRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/news/new", oncameraRoutes);
app.use("/api", sitemapMain); // Changed from "/" to specific path
app.use("/api", sitemapPosts);
app.use("/api", sitemapNews);

// ✅ Serve static files from React build
const frontendPath = path.join(__dirname, "../client/dist");
console.log("FrontedPath : ", frontendPath);

app.use(express.static(frontendPath));

// ✅ Catch-all: serve index.html for any route not matched above
// This enables client-side routing
app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
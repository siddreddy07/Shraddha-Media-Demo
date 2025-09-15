import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";

import userRoutes from "./src/routes/user.routes.js";
import newsRoutes from "./src/routes/news.routes.js";
import oncameraRoutes from "./src/routes/oncamera.routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

// Middlewares
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
  "https://shraddh-media-frontend.netlify.app",
  "https://shraddhamedia.com",
  "https://www.shraddhamedia.com",
  "http://localhost:5173",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Routes
app.get("/", (req, res) => {
  res.send("Hello from Sharda Media");
});

app.use("/api/auth", userRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/news/new", oncameraRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

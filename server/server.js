import express from 'express'
import cookieParser from 'cookie-parser';
import session from "express-session";
import {RedisStore} from "connect-redis";
import dotenv from 'dotenv';
import cors from 'cors';


import userRoutes from './src/routes/user.routes.js';
import newsRoutes from './src/routes/news.routes.js';
import oncameraRoutes from './src/routes/oncamera.routes.js'
import { verifyToken } from './src/middlewares/auth.js';
import { User } from './src/models/user.model.js';
import { getRedis } from './src/services/redis.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

const redisClient = getRedis();

app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET || "your-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
  secure: process.env.NODE_ENV === "production",        // true in prod, false locally
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 2 * 60 * 1000,
},
  })
);



app.use(express.json())
app.use(cookieParser())


const allowedOrigins = [
  'https://shraddh-media-frontend.netlify.app',
  'https://shraddhamedia.com',
  'https://www.shraddhamedia.com',
  'http://localhost:5173'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

console.log('')

app.get('/',(req,res)=>{
    res.send("Hello from Sharda Media")
})




app.use('/api/auth',userRoutes)



app.use('/api/news',newsRoutes)

app.use('/api/news/new',oncameraRoutes)





app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})
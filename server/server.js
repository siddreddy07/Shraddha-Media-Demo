import express from 'express'
import cookieParser from 'cookie-parser';
import session from "express-session";
import dotenv from 'dotenv';
import { connectDb } from './src/config/connectDb.js';
import cors from 'cors';


import userRoutes from './src/routes/user.routes.js';
import newsRoutes from './src/routes/news.routes.js';
import { verifyToken } from './src/middlewares/auth.js';
import { User } from './src/models/user.model.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;




app.use(express.json())
app.use(cookieParser())

app.use(session({
  secret:process.env.SESSION_SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{maxAge:60*1000}
}))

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


app.use('/api/auth',(req,res,next)=>{
  res.set('Cache-Control','no-store, no-cache, must-revalidate');
  next();
})

app.use('/api/auth',userRoutes)



app.use('/api/news',newsRoutes)





app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDb();
})
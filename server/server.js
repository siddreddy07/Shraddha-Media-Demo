import express from 'express'
import cookieParser from 'cookie-parser';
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

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

console.log('')

app.get('/',(req,res)=>{
    res.send("Hello from Sharda Media")
})



app.use('/api/auth',userRoutes)

app.use('/api/news',newsRoutes)





app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDb();
})
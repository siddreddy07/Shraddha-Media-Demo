import express from 'express';
import multer, { diskStorage } from 'multer';
import { addnewsArticle, checkauth, deleteUser, loginUser, logoutUser, registerUser, resendOTP, verifyOTP } from '../controllers/user.controller.js';
import { verifyToken } from '../middlewares/auth.js';
import { User } from '../models/user.model.js';

const router = express.Router();

router.use((req,res,next)=>{
  res.set('Cache-Control','no-store, no-cache, must-revalidate');
  next();
})


export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

router.post('/register',registerUser)

router.post('/login',loginUser)

router.get('/me', verifyToken, checkauth);

router.post('/verifyotp',verifyOTP)

router.delete('/deletebyEmail',deleteUser)

router.post('/logout',verifyToken,logoutUser)

router.post('/resendotp',resendOTP)

router.post('/upload',verifyToken,upload.single('file'),addnewsArticle)

export default router;
import express from 'express';
import multer, { diskStorage } from 'multer';
import { addnewsArticle, checkauth, loginUser, logoutUser, registerUser } from '../controllers/user.controller.js';
import { verifyToken } from '../middlewares/auth.js';
import { User } from '../models/user.model.js';

const router = express.Router();

export const upload = multer({
    storage:diskStorage({}),
    limits: {fileSize: 5 * 1024 * 1024},
})

router.post('/register',registerUser)

router.post('/login',loginUser)

router.get('/me', verifyToken, checkauth);


router.post('/logout',verifyToken,logoutUser)

router.post('/upload',verifyToken,upload.single('file'),addnewsArticle)

export default router;
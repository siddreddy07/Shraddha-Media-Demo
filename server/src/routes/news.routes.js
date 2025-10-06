import express from 'express'
import { deleteArticle, editArticle, getArticleByCategory, getCategoryNews, getlatestbyCategoryinHome, getLatestTrendingAndOthers, readArtcile } from '../controllers/news.controller.js';
import { verifyToken } from '../middlewares/auth.js';
import { upload } from './user.routes.js';


const router = express.Router();



router.get('/news-category',getArticleByCategory)
router.get('/get-news/:category',getlatestbyCategoryinHome)
router.get('/get-news',getLatestTrendingAndOthers)
router.get('/dashboardnews/:category',verifyToken,getCategoryNews)
router.patch('/update/:id',verifyToken,upload.single('file'),editArticle)

router.delete('/delete/:articleId',verifyToken,deleteArticle)



router.get('/:id',readArtcile)

export default router;
import express from 'express'
import { createoncamera, deleteonCamera, editonCamera, getAlloncamera, gettoponcamera } from '../controllers/oncamera.controller.js'
import { verifyToken } from '../middlewares/auth.js'


const router = express.Router()



router.get('/on-camera',gettoponcamera)


router.post('/post/on-camera',verifyToken,createoncamera)

router.put('/update/on-camera/:id',verifyToken,editonCamera)

router.get('/all',verifyToken,getAlloncamera)

router.delete('/delete/on-camera/:id',verifyToken,deleteonCamera)


export default router;
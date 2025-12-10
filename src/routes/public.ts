import express from 'express';
import { homeController } from '../controllers/public/homeController';
import { postController } from '../controllers/public/postController';

const router = express.Router();

router
    .get("/", homeController)
    .get("/post/:slug", postController)
export default router;
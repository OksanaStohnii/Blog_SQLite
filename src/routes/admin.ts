import express from 'express';
import { adminController } from '../controllers/admin/adminController';
import { newPostFormController, createPostController } from '../controllers/admin/postController';
import { editFormController, updatePostController } from '../controllers/admin/postController';
import { deletePostController } from '../controllers/admin/postController';
const router = express.Router();

router
    .get("/", adminController)
    .get("/new", newPostFormController)
    .post("/new", createPostController)
    .get("/:id/edit", editFormController)
    .post("/:id/edit", updatePostController)
    .post("/:id/delete", deletePostController)

export default router;
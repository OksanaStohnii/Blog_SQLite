
import type { Request, Response } from "express"
import { getAllPosts } from "../../models/postModel";

export const homeController = async (_req:Request, res:Response) => {
    const posts = await getAllPosts();
    res.render("../views/public/index.njk", {posts})
}
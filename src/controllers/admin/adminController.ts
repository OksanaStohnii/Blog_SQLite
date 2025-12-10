import type { Request, Response } from "express";
import { getAllPosts } from "../../models/postModel";

export const adminController = async (_req:Request, res:Response) =>{
    const posts = await getAllPosts();
    res.render("../views/admin/index.njk", { posts });
}
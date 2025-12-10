import { Request, Response } from "express";
import { getPostBySlug } from "../../models/postModel";
import sanitize from "sanitize-html";

export const postController = async(_req:Request, res:Response) => {
    const { slug } = _req.params;
    const post = await getPostBySlug(slug);

    if (!post) {
        res.status(404);
        return res.render("public/error.njk");
    }

    const safePost = {
    ...post,
    teaser: sanitize(post.teaser || ""),
    content: sanitize(post.content)
  };

    res.render("../views/public/post.njk", { post: safePost });
}
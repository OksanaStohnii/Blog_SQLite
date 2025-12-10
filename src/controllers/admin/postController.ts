import type { Request, Response } from "express";
import path from "node:path";
import { getDB } from "../../db/database";
import { uniqueSlag } from "../../utils/uniqueSlag";
import { Post } from "../../types/models";

export const newPostFormController = (_req: Request, res: Response) => {
  res.render("admin/formPost.njk");
};

export const createPostController = async (req: Request, res: Response) => {
    const { title, author, teaser, content } = req.body;

    const db = getDB();
    const slug = await uniqueSlag(title);

    if (!title || !author || !content) {
        return res.status(400).send("Missing required fields");
    }
    
    return await new Promise((resolve, reject) => {
        db.run(
            `INSERT INTO blog_entries (title, teaser, author, content, slug) VALUES (?, ?, ?, ?, ?)`,
            [title, teaser, author, content, slug], function (error:Error, newRow:Post) {

        if (error) {
            console.error(error)
          reject(error);
        } else {
          return res.redirect("/admin");
        }
      })
    })
}

export const editFormController = (req: Request, res: Response) => {
  const { id } = req.params;
  const db = getDB();

  db.get(
    `SELECT id, title, author, teaser, content, slug
       FROM blog_entries
      WHERE id = ?`,
    [id],
    (err, row) => {
      if (err) {
        console.error(err);
        return res.status(500).render("public/error.njk");
      }
      if (!row) {
        return res.status(404).render("public/error.njk");
      }
      res.render("admin/formPost.njk", { isEdit: true, post: row });
    }
  );
};

export const updatePostController = (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, author, teaser, content } = req.body || {};

  if (!title || !author || !content) {
    return res.status(400).render("admin/formPost.njk", {
      isEdit: true,
      post: { id, title: title || "", author: author || "", teaser: teaser || "", content: content || "" },
      errors: ["Title, Author and Content are required."]
    });
  }

  const db = getDB();
  db.run(
    `UPDATE blog_entries
        SET title = ?,
            teaser = ?,
            author = ?,
            content = ?
      WHERE id = ?`,
    [title, teaser, author, content, id],
    function (err: Error | null) {
      if (err) {
        console.error("Update error:", err);
        return res.status(500).render("public/error.njk");
      }

      console.log("Update changes", this.changes, "for id", id)
      if(this.changes === 0) {
return res.status(404).render('public/error.njk')
      }
        
  
      
      return res.redirect("/admin");
    }
  );
};

export const deletePostController = (req: Request, res: Response) => {
  const { id } = req.params;
  const db = getDB();

  db.run(
    `DELETE FROM blog_entries WHERE id = ?`,
    [id],
    function (err: Error | null) {
      if (err) {
        console.error("Delete error:", err);
        return res.status(500).render("public/error.njk");
      }
      return res.redirect("/admin");
    }
  );
};
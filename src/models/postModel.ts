import { Post } from "../types/models";
import { getDB } from "../db/database";

export async function getAllPosts(): Promise<Post[]> {
  const db = getDB();
  return new Promise((resolve, reject)=>{
    db.all(
      `SELECT * FROM blog_entries`, [], (error: Error, rowData: Post[]) => {
        if (error) {
          reject(error);
        } else {
          resolve(rowData)
        }
      }
    )
  })
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM blog_entries WHERE slug = ?`, [slug], (error: Error, rowPost: Post) => {
        if (error) {
          reject(error);
        } else {
          resolve(rowPost)
        }
      }
    )
  })
}
import slugify from "slugify";
import { getDB } from "../db/database";
export function toSlug(title:string):string {
    return slugify(title, {lower: true, strict: true});
}

export async function uniqueSlag(title: string): Promise<string> {
    const db = getDB();
    const base = toSlug(title);

    const rows: {slug: string}[] = await new Promise ((resolve, reject) => {
        db.all(
            `SELECT slug FROM blog_entries WHERE slug = ? OR slug LIKE ?`, [base, `${base}-%`],
            (err, data) => (err ? reject(err) : resolve((data || []) as {slug: string}[]))
        )
    });

    if (rows.length === 0) return base;

    const taken = new Set(rows.map(r => r.slug));
    if(!taken.has(base)) return base;

    let n=2;
    while (taken.has(`${base}-${n}`)) n++;
    return `${base}-${n}`
}
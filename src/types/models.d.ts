export interface Post {
    id: string,
    title: string,
    author: string,
    teaser: string,
    content: string,
    slug?: string
}

export type Posts = Post[];
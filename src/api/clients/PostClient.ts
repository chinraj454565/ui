import { WordpressPost } from "@/modules/types/posts"
import ky, { KyInstance } from "ky"

interface WordpressPostParams {
  page?: number
  per_page?: number
  search?: string
  categories?: number[]
  tags?: number[]
  order?: string
  orderby?: string
}

export class PostsClient {
  private readonly kf: KyInstance

  constructor() {
    this.kf = ky.create({
      prefixUrl: process.env.BLOG_URL,
    })
  }

  async all(): Promise<WordpressPost[]> {
    const response = await this.kf.get(
      "wp-json/wp/v2/posts?_embed=wp:featuredmedia",
      {
        next: {
          revalidate: 1000,
        },
      }
    )
    return response.json() as Promise<WordpressPost[]>
  }
}

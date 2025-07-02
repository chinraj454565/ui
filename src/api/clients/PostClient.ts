import { WordpressPost } from "@/modules/types/posts"
import ky, { HTTPError, KyInstance, TimeoutError } from "ky"

export class PostsClient {
  private readonly kf: KyInstance

  constructor() {
    this.kf = ky.create({
      prefixUrl: process.env.BLOG_URL,
      timeout: 10000, // 10 second timeout
      retry: {
        limit: 2,
        methods: ["get"],
        statusCodes: [408, 413, 429, 500, 502, 503, 504],
      },
    })
  }

  async all(): Promise<WordpressPost[]> {
    try {
      if (!process.env.BLOG_URL) {
        console.warn(
          "BLOG_URL environment variable is not set, returning empty posts array"
        )
        return []
      }

      const response = await this.kf.get(
        "wp-json/wp/v2/posts?_embed=wp:featuredmedia,wp:term&per_page=10",
        {
          next: {
            revalidate: 1000,
          },
        }
      )

      if (!response.ok) {
        console.error(
          `Blog API returned status ${response.status}: ${response.statusText}`
        )
        return []
      }

      const posts = (await response.json()) as WordpressPost[]
      return Array.isArray(posts) ? posts : []
    } catch (error) {
      if (error instanceof HTTPError) {
        console.error(
          `Blog API HTTP error: ${error.response.status} ${error.response.statusText}`
        )
      } else if (error instanceof TimeoutError) {
        console.error("Blog API request timed out")
      } else {
        console.error(
          "Blog API request failed:",
          error instanceof Error ? error.message : "Unknown error"
        )
      }

      // Return empty array to prevent page from breaking
      return []
    }
  }
}

import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

interface ITag {
  id: string
  title: string
  slug: string
  description?: string
  banners?: {
    id: string
    image: string
    link?: string
  }[]
  productCount?: number
}

export class TagKyClient extends KyCrudClient<ITag> {
  constructor() {
    super("store/tag")
  }

  async findBySlug(slug: string): Promise<IApiResponse<ITag>> {
    return this.get<ITag>(`/slug/${slug}`, {
      cache: "default",
      next: {
        tags: [`tag/${slug}`],
        revalidate: 3600,
      },
    })
  }

  async one(id: string): Promise<IApiResponse<ITag>> {
    return this.get<ITag>(`/${id}`, {
      cache: "default",
      next: {
        tags: [`tag/${id}`],
        revalidate: 3600,
      },
    })
  }
}

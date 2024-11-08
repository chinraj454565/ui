import { IPage } from "@/modules/types/page"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export class PageClient extends KyCrudClient<IPage> {
  constructor() {
    super("store/page")
  }

  async all(): Promise<IApiResponse<IPage[]>> {
    return this.get<IPage[]>("", {
      cache: "default",
      next: {
        tags: ["pages"],
        revalidate: 3600,
      },
    })
  }

  async one(handle: string): Promise<IApiResponse<IPage>> {
    return this.get<IPage>(`/${handle}`, {
      cache: "default",
      next: {
        tags: [`page/${handle}`],
        revalidate: 3600,
      },
    })
  }
}

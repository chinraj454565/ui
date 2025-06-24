import { IWebsiteScript, ScriptPosition } from "@/modules/types/website-script"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export class WebsiteScriptKyClient extends KyCrudClient<IWebsiteScript> {
  constructor() {
    super("store/website-script")
  }

  async all(): Promise<IApiResponse<IWebsiteScript[]>> {
    return this.get<IWebsiteScript[]>("", {
      cache: "default",
      next: {
        tags: [`website-scripts/all`, `website-scripts`],
        revalidate: 600, // 10 minutes
      },
    })
  }

  async one(id: string): Promise<IApiResponse<IWebsiteScript>> {
    return this.get<IWebsiteScript>(`/${id}`, {
      cache: "default",
      next: {
        tags: [
          `website-script/${id}`,
          `website-scripts/all`,
          `website-scripts`,
        ],
        revalidate: 600, // 10 minutes
      },
    })
  }

  async byPosition(
    position: ScriptPosition
  ): Promise<IApiResponse<IWebsiteScript[]>> {
    return this.get<IWebsiteScript[]>(`/position/${position}`, {
      cache: "default",
      next: {
        tags: [
          `website-scripts/position/${position}`,
          `website-scripts/all`,
          `website-scripts`,
        ],
        revalidate: 600, // 10 minutes
      },
    })
  }
}

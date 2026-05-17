import { IGlobalScript, ScriptPosition } from "@/modules/types/global-script"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export class GlobalScriptKyClient extends KyCrudClient<IGlobalScript> {
  constructor() {
    super("store/global-scripts")
  }

  async all(): Promise<IApiResponse<IGlobalScript[]>> {
    return this.get<IGlobalScript[]>("", {
      cache: "default",
      next: {
        tags: [`global-scripts/all`, `global-scripts`],
        revalidate: 600, // 10 minutes
      },
    })
  }

  async one(id: string): Promise<IApiResponse<IGlobalScript>> {
    return this.get<IGlobalScript>(`/${id}`, {
      cache: "default",
      next: {
        tags: [
          `global-script/${id}`,
          `global-scripts/all`,
          `global-scripts`,
        ],
        revalidate: 600, // 10 minutes
      },
    })
  }

  async byPosition(
    position: ScriptPosition
  ): Promise<IApiResponse<IGlobalScript[]>> {
    return this.get<IGlobalScript[]>(`/position/${position}`, {
      cache: "default",
      next: {
        tags: [
          `global-scripts/position/${position}`,
          `global-scripts/all`,
          `global-scripts`,
        ],
        revalidate: 600, // 10 minutes
      },
    })
  }
}

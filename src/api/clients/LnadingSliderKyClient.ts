import { ILandingSlider } from "@/modules/types/landing-slider"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export class LandingSliderClient extends KyCrudClient<ILandingSlider> {
  constructor() {
    super("store/landing-slider")
  }

  async all(): Promise<IApiResponse<ILandingSlider[]>> {
    return this.get<ILandingSlider[]>("", {
      cache: "default",
      next: {
        tags: ["landing-sliders"],
        revalidate: 3600,
      },
    })
  }

  async web(): Promise<IApiResponse<ILandingSlider[]>> {
    return this.get<ILandingSlider[]>("?platform=WEB", {
      cache: "default",
      next: {
        tags: ["landing-sliders"],
        revalidate: 3600,
      },
    })
  }

  async one(id: string): Promise<IApiResponse<ILandingSlider>> {
    return this.get<ILandingSlider>(`/${id}`, {
      cache: "default",
      next: {
        tags: [`landing-slider/${id}`],
        revalidate: 3600,
      },
    })
  }
}

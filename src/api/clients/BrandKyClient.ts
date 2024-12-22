import { IBrand } from "@/modules/types/brand"
import { KyCrudClient } from "./templates/KyCrudClient"

export class BrandKyClient extends KyCrudClient<IBrand> {
  constructor() {
    super("store/brand")
  }

  async findByHandler(handle: string) {
    return this.get<IBrand>(`/handle/${handle}`)
  }
}

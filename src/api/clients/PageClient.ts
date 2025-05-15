import { IPage } from "@/modules/types/page"
import { CrudClient } from "./templates/CrudClient"
import { IApiResponse } from "../types"

export class PageClient extends CrudClient<IPage> {
  constructor() {
    super("store/page")
  }

  async getByHandle(handle: string): Promise<IApiResponse<IPage>> {
    const res = await this.get<IPage>(`/${handle}`)
    return res.data
  }
}

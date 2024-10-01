import { IProduct } from "@/modules/types/product"
import { Options } from "ky"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export class ProductClient extends KyCrudClient<IProduct> {
  constructor() {
    super("store/product")
  }

  async one(id: string, options: Options): Promise<IApiResponse<IProduct>> {
    return this.get<IProduct>(`/${id}`, {
      next: {
        revalidate: 3600,
        tags: [`product/${id}`],
      },
    })
  }
}

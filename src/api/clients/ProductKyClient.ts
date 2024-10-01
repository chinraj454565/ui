import { IProduct } from "@/modules/types/product"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export class ProductClient extends KyCrudClient<IProduct> {
  constructor() {
    super("store/product")
  }

  async one(id: string): Promise<IApiResponse<IProduct>> {
    return this.get<IProduct>(`/${id}`, {
      cache: "no-store",
      next: {
        revalidate: 3600,
        tags: [`product/${id}`],
      },
    })
  }
}

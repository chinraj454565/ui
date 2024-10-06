import { IBrand } from "@/modules/types/brand"
import { IProduct } from "@/modules/types/product"
import { ISearchProductsParams } from "@/modules/types/search"
import { CrudClient } from "./templates/CrudClient"

export interface ISearchProductsResponse {
  products: IProduct[]
  brands: {
    id: string
    name: string
    handle: string
    productCount: number
  }[]
  ratingsCounts: {
    [key: number]: number
  }
  attributes: {
    title: string
    code: string
    values: {
      value: string
      productCount: number
    }[]
  }[]
}

export class ProductClient extends CrudClient<IProduct> {
  constructor() {
    super("store/product")
  }

  getBrand(handle: string) {
    return this.get<IBrand>(`/${handle}/brand`)
  }

  search(params: ISearchProductsParams) {
    return this.get<ISearchProductsResponse>("/search", { params })
  }
}

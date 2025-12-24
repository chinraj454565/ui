import { IBrand } from "@/modules/types/brand"
import { IProduct } from "@/modules/types/product"
import { ISearchProductsParams } from "@/modules/types/search"
import { af } from "../fetcher"
import { IApiResponse } from "../types"
import { CrudClient } from "./templates/CrudClient"

export interface ISearchProductsResponse {
  products: IProduct[]
  brands: {
    id: string
    name: string
    handle: string
    productCount: number
  }[]
  ingredients: {
    id: string
    name: string
    slug: string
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

  async search(params: ISearchProductsParams) {
    const response = await af.get<IApiResponse<ISearchProductsResponse>>(
      "/store/product-search",
      { params }
    )
    return response
  }

  async getSimilarProducts(id: string, limit: number) {
    const response = await af.get<IApiResponse<IProduct[]>>(
      `/store/product/${id}/similar`,
      {
        params: { limit },
      }
    )
    return response
  }

  async getFrequentlyBoughtTogether(
    id: string,
    page: number = 1,
    limit: number = 10
  ) {
    return this.get<IProduct[]>(`/${id}/frequently-bought`, {
      params: { page, limit },
    })
  }
}

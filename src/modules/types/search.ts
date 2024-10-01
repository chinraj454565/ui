export interface ISearchProductsParams {
  q?: string
  brands?: string // seperated by comma
  categories?: string // seperated by comma
  collections?: string // seperated by comma
  attributes?: string // seperated by comma
  minPrice?: number
  maxPrice?: number
  page?: number
  limit?: number
}

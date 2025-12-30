export interface ISearchProductsParams {
  q?: string | null
  brands?: string | null // seperated by comma
  categories?: string | null // seperated by comma
  collections?: string | null // seperated by comma
  ingredients?: string | null // seperated by comma
  attributes?: string | null // seperated by comma
  minPrice?: string | null
  maxPrice?: string | null
  page?: string | null
  limit?: string | null
  minRating?: string | null
  currentPage?: string | null
  sortBy?:
    | "top-rated"
    | "best-selling"
    | "new"
    | "relevance"
    | "price-asc"
    | "price-desc"
    | string
    | null
  inStock?: string | null
  tag?: string | null
}

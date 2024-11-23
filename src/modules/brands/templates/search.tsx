"use client"
import SearchBoilerplate from "@/modules/search/templates/search"
import { useQueryState } from "nuqs"
import type { FC } from "react"

interface BrandsSearchProps {
  brands: string
}

const BrandsSearchTemplate: FC<BrandsSearchProps> = ({ brands }) => {
  const [categories] = useQueryState("categories")
  const [collections] = useQueryState("collections")
  const [attributes] = useQueryState("attributes")
  const [minPrice] = useQueryState("minPrice")
  const [maxPrice] = useQueryState("maxPrice")
  const [page] = useQueryState("page")
  const [limit] = useQueryState("limit")
  const [sortBy] = useQueryState("sortBy")
  const [minRating] = useQueryState("minRating")
  const [q] = useQueryState("q")
  return (
    <>
      <SearchBoilerplate
        categories={categories}
        collections={collections}
        attributes={attributes}
        minPrice={minPrice}
        maxPrice={maxPrice}
        page={page}
        currentPage='brands'
        sortBy={sortBy}
        q={q}
        limit={limit}
        minRating={minRating}
        brands={brands}
      />
    </>
  )
}
export default BrandsSearchTemplate

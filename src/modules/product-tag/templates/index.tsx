"use client"
import Banner from "@/modules/search/components/banner"
import SearchBoilerplate from "@/modules/search/templates/search"

import { useQueryState } from "nuqs"
import type { FC } from "react"


interface ProductTagTemplateProps { }

const ProductTagTemplate: FC<ProductTagTemplateProps> = ({ }) => {
  const [brands] = useQueryState("brands")
  const [categories] = useQueryState("categories")
  const [collections] = useQueryState("collections")
  const [attributes] = useQueryState("attributes")
  const [minPrice] = useQueryState("minPrice")
  const [maxPrice] = useQueryState("maxPrice")
  const [page] = useQueryState("page")
  const [limit] = useQueryState("limit")
  const [minRating] = useQueryState("minRating")
  const [inStock] = useQueryState("inStock")
  const [sortBy] = useQueryState("sortBy")
  const [tag] = useQueryState("tag")
  return (<>
    <div style={{ fontWeight: "bold", textAlign: "center", fontSize: 20, position: "relative", top: 15 }}>

      {tag == "Bestsellers" ? "Best sellers" :
        tag == "Travel+Kits+%26+Minis"? "Travel kits" :
        tag}

    </div>
    <SearchBoilerplate
      headerContent={<Banner attributes={attributes} tag={tag} />}
      brands={brands}
      categories={categories}
      collections={collections}
      attributes={attributes}
      minPrice={minPrice}
      maxPrice={maxPrice}
      page={page}
      limit={limit}
      minRating={minRating}
      sortBy={sortBy}
      inStock={inStock}
      tag={tag}
    />
  </>
  )
}
export default ProductTagTemplate

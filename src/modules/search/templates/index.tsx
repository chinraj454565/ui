"use client"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import Banner from "../components/banner"
import SearchBoilerplate from "./search"
import CarouselDynamic from "../sections/CarouselDynamic"
import WhatsNewIntro from "../components/what-new-intro"

interface SearchTemplateProps { }

const SearchTemplate: FC<SearchTemplateProps> = ({ }) => {
  const [q] = useQueryState("q")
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
  return (<>
  <WhatsNewIntro />
  <CarouselDynamic />
    <div style={{ fontWeight: "bold", textAlign: "center", fontSize: 20, position: "relative", top: 15 }}>
      
    {sortBy=="new"?"New products":
    "Products"}

    </div>
    <SearchBoilerplate
      q={q}
      headerContent={<Banner attributes={attributes} />}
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
    />
  </>
  )
}
export default SearchTemplate

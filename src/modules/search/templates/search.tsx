"use client"
import { cn } from "@/libs/cn"
import { ISearchProductsParams } from "@/modules/types/search"
import { Anchor } from "@mantine/core"
import Link from "next/link"
import type { FC, ReactNode } from "react"
import { SearchProvider } from "../providers/search-provider"
import { useSearchProducts } from "../queries/use-search"
import SearchPage from "./search-page"

interface SearchBoilerplateProps extends ISearchProductsParams {
  sidebarContent?: ReactNode
  headerContent?: ReactNode
}

const items = [
  { title: "Makeup", href: "/makeup" },
  { title: "Cheek", href: "/makeup/cheek" },
  { title: "Blush", href: "/makeup/cheek/blush" },
].map((item, index) => (
  <Anchor
    size='xs'
    className={cn("text-gray-500", {
      "text-black": index === 2,
    })}
    component={Link}
    href={item.href}
    key={index}
  >
    {item.title}
  </Anchor>
))

const SearchBoilerplate: FC<SearchBoilerplateProps> = ({
  sidebarContent,
  headerContent,
  q,
  brands,
  categories,
  collections,
  attributes,
  minPrice,
  maxPrice,
  page,
  limit,
  minRating,
  sortBy,
}) => {
  const { data: searchResponse, isLoading } = useSearchProducts({
    q: q ?? undefined,
    brands: brands ?? undefined,
    categories: categories ?? undefined,
    collections: collections ?? undefined,
    attributes: attributes ?? undefined,
    minPrice: minPrice ? String(minPrice) : undefined,
    maxPrice: maxPrice ? String(maxPrice) : undefined,
    page: page ? String(page) : undefined,
    limit: limit ? String(limit) : undefined,
    minRating: minRating ? String(minRating) : undefined,
    sortBy: sortBy ?? undefined,
  })

  return (
    <SearchProvider
      products={searchResponse?.data?.data?.products ?? []}
      brands={searchResponse?.data?.data?.brands ?? []}
      attributes={searchResponse?.data?.data?.attributes ?? []}
      ratingsCounts={searchResponse?.data?.data?.ratingsCounts ?? {}}
      meta={
        searchResponse?.data?.meta ?? {
          total: 0,
          items: 0,
          perPage: 0,
          currentPage: 0,
          lastPage: 0,
        }
      }
    >
      <SearchPage
        sidebarContent={sidebarContent}
        headerContent={headerContent}
      />
    </SearchProvider>
  )
}

export default SearchBoilerplate

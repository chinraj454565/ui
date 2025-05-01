"use client"
import { cn } from "@/libs/cn"
import { ISearchProductsParams } from "@/modules/types/search"
import { Anchor, Button } from "@mantine/core"
import Link from "next/link"
import { useEffect, useState, type FC, type ReactNode } from "react"
import { SearchProvider } from "../providers/search-provider"
import { useSearchProducts } from "../queries/use-search"
import SearchPage from "./search-page"
import { usePathname } from "next/navigation"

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
  currentPage,
  inStock,
}) => {
  const {
    data: searchResponse,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useSearchProducts({
    q: q || undefined,
    brands: brands || undefined,
    categories: categories || undefined,
    collections: collections || undefined,
    attributes: attributes || undefined,
    minPrice: minPrice ? String(minPrice) : undefined,
    maxPrice: maxPrice ? String(maxPrice) : undefined,
    page: page ? String(page) : undefined,
    limit: limit ? String(limit) : undefined,
    minRating: minRating ? String(minRating) : undefined,
    sortBy: sortBy || undefined,
    currentPage,
    inStock: inStock ? String(inStock) : undefined,
  })

  const [brandsState, setBrandsState] = useState<
    {
      id: string
      handle: string
      name: string
      productCount: number
    }[]
  >([])
  const [attributesState, setAttributesState] = useState<
    {
      title: string
      code: string
      values: {
        value: string
        productCount: number
      }[]
    }[]
  >([])
  const [ratingsCounts, setRatingsCounts] = useState<{
    [key: string]: number
  }>({})

  const allProducts =
    searchResponse?.pages.flatMap((page) => page.data?.data?.products || []) ||
    []
  const lastPage = searchResponse?.pages[searchResponse.pages.length - 1]
  const firstPage = searchResponse?.pages[0]

  useEffect(() => {
    if (lastPage && !isLoading && !isFetchingNextPage) {
      setBrandsState(lastPage.data?.data?.brands || [])
      setAttributesState(lastPage.data?.data?.attributes || [])
      setRatingsCounts(lastPage.data?.data?.ratingsCounts || {})
    }
  }, [lastPage, isLoading, isFetchingNextPage])

  const pathname = usePathname()

  let brandSlug = ""

  if (pathname.startsWith("/brands/")) {
    brandSlug = pathname.split("/brands/")[1]?.split("/")[0] || ""
  }

  const brandName =
    brandsState.find((brand) => brand.handle === brandSlug)?.name || ""

  console.log("brandName", brandName)

  return (
    <SearchProvider
      products={allProducts}
      brands={brandsState}
      currentPage={currentPage}
      attributes={attributesState}
      loading={isLoading || isFetchingNextPage}
      ratingsCounts={ratingsCounts}
      meta={
        lastPage?.data?.meta || {
          total: 0,
          items: 0,
          perPage: 0,
          currentPage: 0,
          lastPage: 0,
        }
      }
    >
      {brandSlug && (
        <h1 className='text-2xl font-bold text-center my-6 capitalize text-[#AE235B] font-bold'>
          {brandSlug}
        </h1>
      )}

      <SearchPage
        sidebarContent={sidebarContent}
        headerContent={headerContent}
      />

      {allProducts.length > 0 && (
        <p className='text-sm text-gray-500 mb-4 text-center'>
          Showing {allProducts.length} of{" "}
          {searchResponse?.pages[0]?.data?.meta?.total} results
        </p>
      )}
      {hasNextPage && (
        <div className='text-center mb-4'>
          <Button
            loading={isFetchingNextPage}
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? "Loading more..." : "Load more"}
          </Button>
        </div>
      )}
    </SearchProvider>
  )
}

export default SearchBoilerplate

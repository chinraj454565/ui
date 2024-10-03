"use client"
import { cn } from "@/libs/cn"
import FilterBar from "@/modules/search/components/search/filter-bar"
import FilterNav from "@/modules/search/components/search/filter-nav"
import { ISearchProductsParams } from "@/modules/types/search"
import { Anchor, Breadcrumbs } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { LuChevronRight } from "react-icons/lu"
import CurrentFilter from "../components/current-filter"
import SearchCard from "../components/search-card"
import Sorter from "../components/sorter"
import { useSearchProducts } from "../queries/use-search"

interface SearchBoilerplateProps extends ISearchProductsParams {}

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
  const { data: products, isLoading } = useSearchProducts({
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
    <div className='container mb-10'>
      <div>
        <Breadcrumbs
          separator={<LuChevronRight size={12} />}
          separatorMargin='5'
          mt='xs'
        >
          {items}
        </Breadcrumbs>
      </div>
      <FilterNav />
      <div className='md:grid relative lg:grid-cols-[208px_1fr]  gap-[40px] mt-4'>
        <div className='hidden lg:block  overflow-auto'>
          <div className='text-xs'>Filters</div>
          <FilterBar />
        </div>

        <div className=''>
          <CurrentFilter />
          <div className='flex justify-between'>
            <p className='text-gray-500 text-sm'>
              {products?.data?.meta?.items} result
            </p>
            <Sorter />
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {/* {Array.from({ length: 10 }).map((_, index) => (
              <SearchCard
                product={products[index]}
                image='/product2.webp'
                title='Soft Pinch Liquid Blush'
                label='Rare Beauty by Selena Gomez'
                price='₹14 - ₹23'
                rating={4.5}
                colors={12}
                key={index}
                ratingValue='11.3K'
                reviews={100}
              />
            ))} */}

            {products?.data?.data?.map((product, index) => (
              <SearchCard product={product} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchBoilerplate

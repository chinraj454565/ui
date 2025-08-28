'use client'

import ResponseRender from "@/components/common/response-render"
import { cn } from "@/libs/cn"
import { Anchor } from "@mantine/core"
import Link from "next/link"
import { useQueryState } from "nuqs"
import { useEffect, type FC, type ReactNode } from "react"
import CurrentFilter from "../components/current-filter"
import SearchCard from "../components/search-card"
import SearchCardLoader from "../components/search-card-loader"
import FilterBar from "../components/search/filter-bar"
import FilterNav from "../components/search/filter-nav"
import Sorter from "../components/sorter"
import { useSearch } from "../providers/search-provider"

interface SearchPageProps {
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

const SearchPage: FC<SearchPageProps> = ({ sidebarContent, headerContent }) => {
  const [q] = useQueryState("q")
  const [tag] = useQueryState("tag")
  const { products, brands, attributes, meta, loading, loadingMore } =
    useSearch()

  useEffect(() => {
    if (!loading) {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }, [products, meta, loading])

  return (
    <div className='container mb-10'>
      <div></div>

      <FilterNav />
      <div className='md:grid relative lg:grid-cols-[208px_1fr]  gap-[40px] mt-4'>
        <div className='hidden lg:block  overflow-auto'>
          {sidebarContent}
          <div className='text-xs ml-4 text-gray-500 '>Filters</div>
          <FilterBar />
        </div>

        <div className=''>
          <div className='flex items-center gap-2 mb-0 lg:mb-3 w-full overflow-hidden'>
            <CurrentFilter>
              {({ removeAllFilters, filtered }) => (
                <>
                  {filtered.length > 0 && (
                    <Anchor
                      className='text-sm text-nowrap flex-shrink-0'
                      onClick={removeAllFilters}
                    >
                      Clear All
                    </Anchor>
                  )}
                </>
              )}
            </CurrentFilter>
          </div>
          <div className='flex justify-between mb-1'>
            <p className='text-gray-500 text-sm'>
              {meta?.total} {meta?.total === 1 ? "result" : "results"}{" "}
              {q ? `for "${q}"` : ""}
            </p>
            <div className='hidden lg:block'>
              <Sorter />
            </div>
          </div>
          {headerContent}
          <ResponseRender
            data={products}
            loading={loading}
            loadingMore={loadingMore}
            loader={
              <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {Array.from({ length: 10 }).map((_, index) => (
                  <SearchCardLoader key={index} />
                ))}
              </div>
            }
            render={(data) => (
              <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4'>
                {data?.map((product, index) => (
                  <SearchCard product={product} key={index} />
                ))}
              </div>
            )}
            empty={
              <div className='text-center py-10'>
                <h2 className='text-2xl font-bold text-gray-700'>
                  Sorry, there are no products that match your filter choices.
                </h2>
                <p className='text-gray-500 mt-2'>
                  Try changing some of your filters to see product results.
                </p>
                {q && (
                  <p className='text-gray-500 mt-2'>
                    for the keyword:{" "}
                    <span className='font-semibold'>{`" ${q} "`}</span>
                  </p>
                )}
              </div>
            }
          />
        </div>
      </div>
    </div>
  )
}

export default SearchPage

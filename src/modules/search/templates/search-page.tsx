import { cn } from "@/libs/cn"
import { Anchor, Breadcrumbs } from "@mantine/core"
import Link from "next/link"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { LuChevronRight } from "react-icons/lu"
import CurrentFilter from "../components/current-filter"
import SearchCard from "../components/search-card"
import FilterBar from "../components/search/filter-bar"
import FilterNav from "../components/search/filter-nav"
import Sorter from "../components/sorter"
import { useSearch } from "../providers/search-provider"

interface SearchPageProps {}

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

const SearchPage: FC<SearchPageProps> = ({}) => {
  const [q] = useQueryState("q")
  const { products, brands, attributes, meta } = useSearch()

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
              {meta?.items} result {q ? `for "${q}"` : ""}
            </p>
            <Sorter />
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {products?.map((product, index) => (
              <SearchCard product={product} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchPage

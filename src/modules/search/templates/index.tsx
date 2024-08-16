"use client"
import { cn } from "@/libs/cn"
import SearchCard from "@/modules/search/components/search-card"
import FilterBar from "@/modules/search/components/search/filter-bar"
import FilterNav from "@/modules/search/components/search/filter-nav"
import { Anchor, Breadcrumbs, Button, Menu } from "@mantine/core"
import { useProducts } from "medusa-react"
import Link from "next/link"
import type { FC } from "react"
import { LuChevronDown, LuChevronRight } from "react-icons/lu"

interface SearchTemplateProps {
  search: string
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

const SearchTemplate: FC<SearchTemplateProps> = ({ search }) => {
  const { products } = useProducts({
    q: search,
    expand: "variants.prices,images,collection",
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
        <div className='hidden lg:block sticky top-[90px] max-h-[calc(100vh-90px)] overflow-auto'>
          <div className='text-xs'>Filters</div>
          <FilterBar />
        </div>
        <div className=''>
          <div className='flex justify-between'>
            <p className='text-gray-500 text-sm'>
              {products?.length} result for {search}
            </p>
            <Menu shadow='md' width={200}>
              <Menu.Target>
                <Button
                  variant='transparent'
                  className='text-black font-normal'
                  rightSection={<LuChevronDown size={12} />}
                >
                  Sort By: <strong>Relevance</strong>
                </Button>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Item>Relevance</Menu.Item>
                <Menu.Item>Best Selling</Menu.Item>
                <Menu.Item>Top Rated</Menu.Item>
                <Menu.Item>Price: Low to High</Menu.Item>
                <Menu.Item>Price: High to Low</Menu.Item>

                <Menu.Item>New</Menu.Item>
              </Menu.Dropdown>
            </Menu>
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

            {products?.map((product, index) => (
              <SearchCard product={product} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchTemplate

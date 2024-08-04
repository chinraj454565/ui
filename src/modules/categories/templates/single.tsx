"use client"
import { cn } from "@/libs/cn"
import SearchCard from "@/modules/search/components/search-card"
import FilterBar from "@/modules/search/components/search/filter-bar"
import FilterNav from "@/modules/search/components/search/filter-nav"
import { Anchor, Breadcrumbs, Button, Menu } from "@mantine/core"
import { useProducts } from "medusa-react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import type { FC } from "react"
import { LuChevronDown, LuChevronRight } from "react-icons/lu"

interface CategoryTemplateProps {}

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

const filterOptionsForCategory = [
  {
    label: "New",
    icon: "/cat-7.JPG",
  },
  {
    label: "Bestsellers",
    icon: "/cat-1.png",
  },
  {
    label: "Sale",
    icon: "/cat-8.jpg",
  },
  {
    label: "Makeup",
    icon: "/cat-1.png",
  },
  {
    label: "Skincare",
    icon: "/cat-4.jpg",
  },
  {
    label: "Hair",
    icon: "/cat-3.JPG",
  },
  {
    label: "Tools",
    icon: "/cat-2.png",
  },
  {
    label: "Minis",
    icon: "/cat-5.png",
  },
]

const CategoryTemplate: FC<CategoryTemplateProps> = () => {
  const searchParams = useSearchParams()
  const search = searchParams.get("q") as string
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
          <div className='text-lg font-bold'>Makeup and tools</div>
          <div className='text-xs'>Filters</div>
          <FilterBar />
        </div>
        <div className=''>
          <div className='grid lg:grid-cols-5 gap-5 md:grid-cols-3 grid-cols-2'>
            {filterOptionsForCategory.map((filter) => (
              <div
                key={filter.icon}
                className='shadow border p-2 rounded flex justify-between items-center'
              >
                <p className='text-sm font-medium'>{filter.label}</p>
                <Image
                  src={filter.icon}
                  height={25}
                  width={25}
                  alt={filter.label}
                />
              </div>
            ))}
          </div>
          <div className='flex justify-between mt-3'>
            <p className='text-gray-500 text-sm'>{products?.length} result</p>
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
                price='$14.00 - $23.00'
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

export default CategoryTemplate

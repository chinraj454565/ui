"use client"
import { cn } from "@/libs/cn"
import SearchCard from "@/modules/search/components/search-card"
import FilterBar from "@/modules/search/components/search/filter-bar"
import FilterNav from "@/modules/search/components/search/filter-nav"
import {
  Anchor,
  Breadcrumbs,
  Button,
  Divider,
  Menu,
  Spoiler,
} from "@mantine/core"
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

export const browseProductsInfo = [
  "Vegan (1229)",
  "Shop by Concern (1217)",
  "Moisturizers (666)",
  "Cleansers (414)",
  "Lip Balms & Treatments (140)",
  "FSA & HSA Eligible (236)",
  "Mini Size (233)",
  "Treatments (570)",
  "Value & Gift Sets (224)",
  "Eye Care (202)",
  "Masks (150)",
  "Sunscreen (210)",
  "Wellness (94)",
  "High Tech Tools (76)",
  "Self Tanners (52)",
]

const CategoryTemplate: FC<CategoryTemplateProps> = () => {
  const searchParams = useSearchParams()
  const search = searchParams.get("q") as string
  const { products } = useProducts({
    q: search,
    expand: "variants.prices,images,collection",
  })
  return (
    <>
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
                  className='shadow hover:opacity-65 border p-2 rounded flex justify-between items-center'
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
      <div className='container mb-10'>
        <Divider className='my-10' />
        <h2 className='md:text-xl text-sm  font-bold'>
          Browse More in Skincare
        </h2>
        <div className='grid lg:grid-cols-5 mt-4 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-2'>
          {browseProductsInfo.map((item, i) => (
            <div
              key={`product-${i}-item`}
              className='shadow hover:opacity-65 border p-2 rounded flex justify-between items-center'
            >
              <p className='text-sm font-medium'>{item}</p>
            </div>
          ))}
        </div>
      </div>
      <div className='container mb-10'>
        <Divider className='my-10' />
        <Spoiler
          maxHeight={70}
          classNames={{
            control: "text-sm text-blue-400",
          }}
          showLabel='Show more'
          hideLabel='Show less'
        >
          <p className='text-sm'>
            Put your best face forward with high-performance skin care. Our
            range of skin care products cleanses, treats, moisturizes, &
            protects with results-driven formulas & powerful ingredients.
            Thirsty skin? Keep skin hydrated with our{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              hyaluronic acid skin care products
            </Anchor>
            . Breaking out? Combat acne with our{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              salicylic acid skin care products
            </Anchor>
            . Fine lines & wrinkles giving you a hard time?{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              Alpha hydroxy acids skincare products
            </Anchor>{" "}
            are your new BFF. For deeper exfoliation browse{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              glycolic acid skin care products
            </Anchor>{" "}
            or{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              lactic acid skin care products
            </Anchor>{" "}
            if you have sensitive or dry skin. Can&apos;t solve your anti-aging
            skin puzzle? Let our{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              retinoid skin care products
            </Anchor>{" "}
            find the missing piece. Don&apos;t feel like negotiating with your
            skin when it comes to collagen production? Keep skin firm and tight
            with our{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              vitamin C skin care products
            </Anchor>
            . Discover the{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              best sunscreens
            </Anchor>{" "}
            to protect your skin now!
          </p>
          <p className='mt-4 text-sm'>
            Interested in learning how to achieve your skincare goals? Check out
            our{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              skincare classes
            </Anchor>{" "}
            or{" "}
            <Anchor
              href='#'
              className='text-blue-400 text-sm'
              underline='always'
            >
              skincare events
            </Anchor>{" "}
            to see if there are any available at a Sephora location near you!
          </p>
        </Spoiler>
        <div className=' mb-10 mt-16'>
          <Divider className='my-10' />
        </div>
        <div>
          <div className='py-0'>
            <p className='text-sm'>
              <strong>Related Content: </strong>
              <Anchor className='text-black text-sm' href='#'>
                Anti-Aging Cream & Anti-Aging Products
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Face Wash & Facial Cleanser
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Moisturizer
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Face Moisturizer & Skin Moisturizer
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Moisturizer for Men & Face Lotion for Men
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Face Sunscreen
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Sunscreen
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Clean Skincare | Natural & Organic Options
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Wellness + Skincare
              </Anchor>
              ,{" "}
              <Anchor className='text-black text-sm' href='#'>
                Face Washes for Acne-Prone Skin
              </Anchor>
            </p>
          </div>
        </div>{" "}
        <div className=' mb-10'>
          <Divider className='my-10' />
        </div>
      </div>
    </>
  )
}

export default CategoryTemplate

"use client"
import { cn } from "@/libs/cn"
import SearchBoilerplate from "@/modules/search/templates/search"
import { IBanner } from "@/modules/types/banner"
import { Anchor, Box, Breadcrumbs, Divider, Spoiler } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useQueryState } from "nuqs"
import { useMemo, type FC } from "react"
import { LuChevronRight } from "react-icons/lu"
import { useCategory } from "../queries/use-category"

interface CategoryTemplateProps {
  handler: string
  type: "brands" | "products"
  banner?: IBanner
}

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

const CategoryTemplate: FC<CategoryTemplateProps> = ({
  handler,
  type,
  banner,
}) => {
  const [collections] = useQueryState("collections")
  const [attributes] = useQueryState("attributes")
  const [minPrice] = useQueryState("minPrice")
  const [maxPrice] = useQueryState("maxPrice")
  const [page] = useQueryState("page")
  const [limit] = useQueryState("limit")
  const [minRating] = useQueryState("minRating")
  const [brands] = useQueryState("brands")
  const [sortBy] = useQueryState("sortBy")
  const pathname = usePathname()

  const { category } = useCategory(handler)

  const breadCrumbsItems = useMemo(() => {
    const items: { label: string; href: string; disabled?: boolean }[] = []

    if (category?.breadcrumbs) {
      category.breadcrumbs.forEach((breadcrumb, i) => {
        items.push({
          label: breadcrumb.label,
          href: `/product-category/${breadcrumb.handle}`,
          disabled: i === category.breadcrumbs.length - 1,
        })
      })
    }

    return items
  }, [category?.breadcrumbs])

  return (
    <>
      <div className='container mb-10'>
        <div className='my-5'>
          <Breadcrumbs
            separator={<LuChevronRight size={16} />}
            classNames={{
              root: "flex-nowrap md:flex-wrap flex gap-1 text-sm w-max md:w-full",
              separator: "text-gray-400",
            }}
          >
            {breadCrumbsItems.map((item) => (
              <Anchor
                component={Link}
                key={item.label}
                href={item.disabled ? "#" : item.href}
                className={cn(
                  "text-xs whitespace-nowrap md:whitespace-normal break-words md:break-words max-w-full md:max-w-[95%] text-ellipsis leading-snug line-clamp-3",
                  item.disabled ? "text-gray-500 hover:no-underline" : ""
                )}
              >
                {item.label}
              </Anchor>
            ))}
          </Breadcrumbs>
        </div>

        {/* <div className='grid lg:grid-cols-5 gap-5 md:grid-cols-3 grid-cols-2'>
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
            </div> */}
        <SearchBoilerplate
          sidebarContent={
            <div className=' ml-4'>
              <p className='text-lg font-bold mb-3'>{category?.name}</p>
              {category?.subCategories.map((subCategory) => (
                <Anchor
                  color='black'
                  component={Link}
                  href={`/product-category/${subCategory.handle}`}
                  key={subCategory.handle}
                  className='text-sm text-black block my-2'
                >
                  {subCategory.name} ({subCategory.productCount})
                </Anchor>
              ))}
            </div>
          }
          sortBy={sortBy}
          categories={handler}
          collections={collections}
          attributes={attributes}
          minPrice={minPrice}
          maxPrice={maxPrice}
          page={page}
          limit={limit}
          minRating={minRating}
          brands={brands}
        />
      </div>
      {category?.subCategories?.length && (
        <div className='container mb-10'>
          <Divider className='my-10' />
          <h2 className='md:text-xl text-sm  font-bold'>
            Browse More in {category?.name}
          </h2>
          <div className='grid lg:grid-cols-5 mt-4 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-2'>
            {category?.subCategories.map((item, i) => (
              <Box
                component={Link}
                href={`/product-category/${item.handle}`}
                key={`product-${i}-item`}
                className='shadow hover:opacity-65 border p-2 rounded flex justify-between items-center'
              >
                <p className='text-sm font-medium'>
                  {item.name} ({item.productCount})
                </p>
              </Box>
            ))}
          </div>
        </div>
      )}
      <div className='container mb-10'>
        {category?.description && (
          <>
            <Divider className='my-10' />
            <Spoiler
              maxHeight={70}
              classNames={{
                control: "text-sm text-blue-400",
              }}
              showLabel='Show more'
              hideLabel='Show less'
            >
              <div
                className='prose prose-sm max-w-full'
                dangerouslySetInnerHTML={{ __html: category?.description }}
              />
            </Spoiler>
          </>
        )}
        <div className=' mb-10 mt-16'>
          <Divider className='my-10' />
        </div>
        {/* <div>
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
        </div>{" "} */}
        {/* <div className=' mb-10'>
          <Divider className='my-10' />
        </div> */}
      </div>
    </>
  )
}

export default CategoryTemplate

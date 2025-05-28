"use client"

import { Anchor, Button } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FC, useMemo } from "react"
import Menu from "../../ui/menu"
import HeaderSocialBar from "./socialMedia-header"

interface MenuItem {
  label: string
  href: string
  subItems?: MenuItem[]
  images?: Array<{
    src: string
    title: string
    url: string
  }>
}

const urlEncode = (str: string) => {
  return encodeURIComponent(str)
}

const LowerNavbar: FC = () => {
  const pathname = usePathname()

  const menuItems = useMemo<MenuItem[]>(
    () => [
      {
        label: "Shop All",
        href: "/search",
        images: [
          {
            src: "https://beautybarn.in/wp-content/uploads/2021/06/conscious-beauty-header.jpg",
            title: "Conscious Beauty",
            url: "https://beautybarn.in/conscious-beauty/",
          },
        ],
        subItems: [
          {
            label: "SHOP",
            href: "#",
            subItems: [
              { label: "All Products", href: "/search" },
              { label: "New Arrivals", href: "/search?sortBy=new" },
              { label: "Best Sellers", href: "/product-tag?tag=Bestsellers" },
              {
                label: "Travel Kits & Minis",
                href: `/product-tag?tag=Travel+Kits+%26+Minis`,
              },
              { label: "Bundles", href: "/product-tag?tag=Bundles" },
              { label: "Merch", href: "/product-tag?tag=Merch" },
            ],
          },
          {
            label: "SKIN CARE",
            href: "#",
            subItems: [
              {
                label: "Double Cleansing Products",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Double Cleansing Products"
                )}"]}`,
              },
              {
                label: "Exfoliators",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Chemical & Physical Exfoliator"
                )}"]}`,
              },
              {
                label: "Toners",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Facial Mists & Toners"
                )}"]}`,
              },
              {
                label: "Essences",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Essence Toner & serum"
                )}"]}`,
              },
              {
                label: "Serums & Ampoules",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Face Serum & Ampoule"
                )}"]}`,
              },
              {
                label: "Masks",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Sheet & Wash-Off Face Masks"
                )}"]}`,
              },
              {
                label: "Best Acne Spots Treatment",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Best Acne Spots Treatment"
                )}"]}`,
              },
              {
                label: "Eye Creams & Serums",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Eye Creams & Serums"
                )}"]}`,
              },
              {
                label: "Moisturizers",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Moisturizers & Lotions"
                )}"]}`,
              },
              {
                label: "Sunscreen",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Sunscreen"
                )}"]}`,
              },
              {
                label: "Hair and Body",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Hair and Body"
                )}"]}`,
              },
              {
                label: "Makeup and Tools",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Makeup and Tools"
                )}"]}`,
              },
            ],
          },

          {
            label: "SKIN TYPE",
            href: "#",
            subItems: [
              {
                label: "Oily",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Oily"
                )}"]}`,
              },
              {
                label: "Dry",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Dry"
                )}"]}`,
              },
              {
                label: "Combination",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Combination"
                )}"]}`,
              },
              {
                label: "Normal",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Normal"
                )}"]}`,
              },
            ],
          },
          {
            label: "SKIN CONCERN",
            href: "#",
            subItems: [
              {
                label: "Acne-Prone Skin",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Effective Acne Skin Care Products"
                )}"]}`,
              },
              {
                label: "Anti-Aging",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Best Anti-Aging Products Online"
                )}"]}`,
              },
              {
                label: "Dry and Dehydrated Skin",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Hydrating Dry Skin Care Products"
                )}"]}`,
              },
              {
                label: "Oil Control & Enlarged Pores",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Open Pores / Oil Control Skin Care Products"
                )}"]}`,
              },
              {
                label: "Pigmentation & Dark Spots",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Pigmentation Skin Care Products"
                )}"]}`,
              },
              {
                label: "Redness & Irritated Skin",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Facial Redness Reducing Products"
                )}"]}`,
              },
              {
                label: "Sensitive",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Sensitive Skin Products"
                )}"]}`,
              },
            ],
          },
        ],
      },
      {
        label: "Best Sellers",
        href: "/product-tag?tag=Bestsellers",
        image: {
          src: "/images/featured/hanyul.jpg",
          title: "HANYUL",
          url: "/brands/hanyul",
        },
      },
      {
        label: "Routines",
        href: "#",

        subItems: [
          {
            label: "",
            href: "",
            subItems: [
              {
                label: "Pigmentation / Melasma / Dark Spots",
                href: `/product-tag?tag=${urlEncode(
                  "Pigmentation / Melasma / Dark Spots Routine"
                )}`,
              },
              {
                label: "Anti-Aging / Fine Lines / Sun Spots",
                href: `/product-tag?tag=${urlEncode(
                  "Anti-Aging / Fine Lines / Sun Spots Routine"
                )}`,
              },
              {
                label: "Acne-Prone Skin / Severe Breakouts / Scars",
                href: `/product-tag?tag=${urlEncode(
                  "Acne-Prone Skin / Severe Breakouts / Scars Routine"
                )}`,
              },
              {
                label: "Dry / Dull / Tired / Dehydrated Skin",
                href: `/product-tag?tag=${urlEncode(
                  "Dry / Dull / Tired / Dehydrated Skin Routine"
                )}`,
              },
              {
                label: "Oily Skin / Blackheads / Clogged, Enlarged Pores",
                href: `/product-tag?tag=${urlEncode(
                  "Oily Skin / Blackheads / Clogged"
                )}`,
              },
              {
                label: "Combination Skin",
                href: `/product-tag?tag=${urlEncode(
                  "Combination Skin Routine"
                )}`,
              },
              {
                label: "Sensitive / Redness-Prone / Rosacea Skin",
                href: `/product-tag?tag=${urlEncode(
                  "Sensitive / Redness-Prone / Rosacea Skin Routine"
                )}`,
              },
              {
                label: "Beginner's Skincare",
                href: `/product-tag?tag=${urlEncode(
                  "Beginner’s Skincare Routine"
                )}`,
              },
              {
                label: "Teen Skincare",
                href: `/product-tag?tag=${urlEncode("Teen Skincare Routine")}`,
              },
              {
                label: "Men's Skincare",
                href: `/product-tag?tag=${urlEncode("Men’s Skincare Routine")}`,
              },
            ],
          },
        ],
      },
      {
        label: "Brands",
        href: "/brands",
        subItems: [
          {
            label: "Featured Brands",
            href: "/brands/featured",
            subItems: [
              { label: "By Wishtrend", href: "/brands/bywishtrend" },
              { label: "I'm from", href: "/brands/im-from" },
              { label: "Isntree", href: "/brands/isntree" },
              { label: "Dear Klairs", href: "/brands/dear-klairs" },
              { label: "Cosrx", href: "/brands/cosrx" },
              { label: "AXIS-Y", href: "/brands/axis-y" },
              { label: "VT Cosmetics", href: "/brands/vt-cosmetics" },
            ],
          },
          {
            label: "More",
            href: "/brands/more",
            subItems: [
              { label: "Beauty of Joseon", href: "/brands/beauty-of-joseon" },
              { label: "Benton", href: "/brands/benton" },
              { label: "Etude House", href: "/brands/etudehouse" },
              { label: "Holika Holika", href: "/brands/holika-holika" },
              { label: "JMsolution", href: "/brands/jmsolution-brands" },
            ],
          },
          {
            label: "\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B",
            href: "#",
            subItems: [
              { label: "Laneige", href: "/brands/laneige" },
              { label: "Lilybyred", href: "/brands/lilybyred" },
              { label: "Medicube", href: "/brands/medicube" },
              { label: "Muldream", href: "/brands/muldream" },
              { label: "Priveda", href: "/brands/priveda" },
            ],
          },
          {
            label: "\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B",
            href: "#",
            subItems: [
              { label: "SKIN1004", href: "/brands/skin1004-brands" },
              { label: "SOME BY MI", href: "/brands/somebymi" },
              { label: "Spot Patch", href: "/brands/spot-patch" },
            ],
          },
          {
            label: "Exclusive",
            href: "#",
            subItems: [
              { label: "Annalia Beauty", href: "/brands/annalia-beauty" },
              { label: "ILIMI", href: "/brands/ilimi" },
            ],
          },
        ],
      },
      {
        label: "Hot Deals",
        href: "/product-tag?tag=Hot+Deals",
      },

      { label: "Blog", href: "https://blog.beautybarn.in" },
      { label: "Rewards", href: "/rewards" },
      { label: "Ask Us", href: "/consult-with-our-beauty-experts" },
    ],
    []
  )

  const renderSubItems = (
    subItems: MenuItem[],
    images?: Array<{ src: string; title: string; url: string }>,
    onClose?: () => void
  ) => {
    return (
      <div className='container mx-auto py-6 flex flex-col md:flex-row gap-8'>
        {/* Left Section (Text Items) */}
        <div className='flex-1 grid grid-cols-2 md:grid-cols-4 gap-6'>
          {subItems.map((subItem) => (
            <div key={subItem.href} className='space-y-4'>
              {subItem.label && (
                <h3 className='text-xs font-bold tracking-wider text-gray-500 uppercase mb-3'>
                  {subItem.label}
                </h3>
              )}
              {subItem.subItems && (
                <ul className='space-y-2.5'>
                  {subItem.subItems.map((item) => (
                    <li key={item.href}>
                      <Anchor
                        underline='hover'
                        className='text-sm text-gray-600 hover:text-gray-900 whitespace-nowrap '
                        component={Link}
                        href={item.href}
                        target={
                          item.href.startsWith("https") ? "_blank" : undefined
                        }
                        onClick={onClose}
                      >
                        {item.label}
                      </Anchor>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Right Section (Images) */}
        {images && images.length > 0 && (
          <div className='col-span-12 md:col-span-5 grid auto-cols-max grid-flow-col gap-12 overflow-x-auto'>
            {images.map((image, index) => (
              <Link
                key={index}
                href={image.url}
                className='w-[150px] sm:w-[180px] md:w-[210px] lg:w-[210px] xl:w-[240px] aspect-[4/3] relative overflow-hidden rounded-lg group flex-shrink-0'
                onClick={onClose}
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  width={300}
                  height={300}
                  className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2'>
                  <span className='text-white text-sm font-medium'>
                    {image.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  const renderTopLevelCategories = () => {
    return menuItems.map((item) => (
      <Menu
        containSubItem={!!item.subItems}
        key={item.href}
        href={item.href}
        render={item.label}
        target={item.href.startsWith("https") ? "_blank" : undefined}
      >
        {({ onClose }) =>
          item.subItems && (
            <div
              className='absolute left-0 right-0 bg-white shadow-lg border-t '
              style={{ zIndex: "1000" }}
            >
              {renderSubItems(item.subItems, item.images, onClose)}
            </div>
          )
        }
      </Menu>
    ))
  }

  return (
    <>
      <div className='bg-primary hidden md:block sticky top-16 lg:top-[72px]   z-30'>
        <div className='relative bg-[#D93C7F] text-white'>
          <div className='container mx-auto flex items-center justify-between p-0'>
            {/* Left: Top-level categories */}
            <div className='flex w-full justify-between lg:items-center gap-4 md:gap-2 lg:gap-5 xl:gap-8 text-sm flex-nowrap hide-scrollbar touch-pan-x'>
              {renderTopLevelCategories()}
            </div>

            {/* Right: Social Icons */}
            <div className='hidden lg:flex items-center gap-4 text-sm'>
              <HeaderSocialBar />
            </div>
          </div>
        </div>
      </div>

      {/* <div className='flex'>
            <div className='p-0 container mx-auto flex items-center justify-start gap-8 text-sm'>
              {renderTopLevelCategories()}
            </div>
            <HeaderSocialBar />
          </div> */}

      {pathname === "/" && (
        <div className='sticky top-12 z-30 md:hidden bg-primary'>
          <div className='hide-scrollbar touch-pan-x overflow-x-auto flex flex-nowrap items-center gap-2'>
            <div className='flex container gap-2 py-2 pr-3'>
              {menuItems.map((item) => (
                <Button
                  component={Link}
                  radius='sm'
                  size='compact-sm'
                  variant='default'
                  key={item.href}
                  href={item.href}
                  target={item.href.startsWith("https") ? "_blank" : undefined}
                  className='w-full overflow-visible shadow-md whitespace-nowrap'
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default LowerNavbar

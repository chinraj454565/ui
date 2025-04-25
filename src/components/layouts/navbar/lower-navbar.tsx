"use client"

import { Anchor, Button, ScrollArea } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FC, useMemo } from "react"
import Menu from "../../ui/menu"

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
            label: "START HERE",
            href: "#",
            subItems: [
              { label: "Shop All", href: "/search" },
              { label: "Newly Curated", href: "/search?sortBy=new" },
              { label: "Best Sellers", href: "/search?sortBy=top-rated" },
              {
                label: "Sets & Routines",
                href: "/product-category/sets-routines",
              },
              { label: "Soko Steals", href: "/product-tag/soko-steals" },
              { label: "Soko Rewards", href: "/rewards" },
              { label: "Soko Merch", href: "/product-category/merch" },
              { label: "Gift Cards", href: "/gift-cards" },
            ],
          },
          {
            label: "FEATURED COLLECTIONS",
            href: "#",
            subItems: [
              {
                label: "Best of K-Beauty®",
                href: "/collections/best-of-k-beauty",
              },
              { label: "Exclusives", href: "/collections/exclusives" },
              { label: "The MINI Edit", href: "/collections/mini-edit" },
              { label: "Vitamin C", href: "/collections/vitamin-c" },
              { label: "Retinol", href: "/collections/retinol" },
              {
                label: "Clean Skin Care",
                href: "/collections/clean-skin-care",
              },
              { label: "Vegan Skin Care", href: "/collections/vegan" },
            ],
          },
          {
            label: "PRODUCT TYPE",
            href: "#",
            subItems: [
              {
                label: "Double Cleanse",
                href: "/product-category/double-cleanse",
                subItems: [
                  {
                    label: "Cleansing Balms",
                    href: "/product-category/cleansing-balms",
                  },
                  {
                    label: "Oil Cleansers",
                    href: "/product-category/oil-cleansers",
                  },
                  {
                    label: "Water Cleansers",
                    href: "/product-category/water-cleansers",
                  },
                ],
              },
              {
                label: "Exfoliators",
                href: "/product-category/exfoliators",
                subItems: [
                  {
                    label: "Physical Exfoliators",
                    href: "/product-category/physical-exfoliators",
                  },
                  {
                    label: "Chemical Exfoliators",
                    href: "/product-category/chemical-exfoliators",
                  },
                ],
              },
              {
                label: "Toners",
                href: "/product-category/toners",
                subItems: [
                  {
                    label: "Acid Toners",
                    href: "/product-category/acid-toners",
                  },
                  {
                    label: "Cleansing Toners",
                    href: "/product-category/cleansing-toners",
                  },
                  { label: "Toner Pads", href: "/product-category/toner-pads" },
                  {
                    label: "Hydrating Toners",
                    href: "/product-category/hydrating-toners",
                  },
                ],
              },
              {
                label: "Treatments",
                href: "/product-category/treatments",
                subItems: [
                  { label: "Essences", href: "/product-category/essences" },
                  {
                    label: "Serums & Ampoules",
                    href: "/product-category/serums-ampoules",
                  },
                  {
                    label: "Spot Treatment",
                    href: "/product-category/spot-treatment",
                  },
                ],
              },
              {
                label: "Masks",
                href: "/product-category/masks",
                subItems: [
                  {
                    label: "Sheet Masks",
                    href: "/product-category/sheet-masks",
                  },
                  {
                    label: "Wash-off Masks",
                    href: "/product-category/wash-off-masks",
                  },
                  {
                    label: "Sleeping Masks",
                    href: "/product-category/sleeping-masks",
                  },
                ],
              },
              {
                label: "Eye Care",
                href: "/product-category/eye-care",
                subItems: [
                  { label: "Eye Cream", href: "/product-category/eye-cream" },
                  { label: "Eye Masks", href: "/product-category/eye-masks" },
                ],
              },
              {
                label: "Moisturizers",
                href: "/product-category/moisturizers",
                subItems: [
                  {
                    label: "Facial Moisturizer",
                    href: "/product-category/facial-moisturizer",
                  },
                  {
                    label: "Facial Mist",
                    href: "/product-category/facial-mist",
                  },
                  { label: "Facial Oil", href: "/product-category/facial-oil" },
                ],
              },
              {
                label: "Sun Protection",
                href: "/product-category/sun-protection",
                subItems: [
                  { label: "Sunscreen", href: "/product-category/sunscreen" },
                  {
                    label: "Makeup & SPF",
                    href: "/product-category/makeup-spf",
                  },
                ],
              },
              {
                label: "Hair & Body",
                href: "/product-category/hair-body",
                subItems: [
                  {
                    label: "Makeup & Tools",
                    href: "/product-category/makeup-tools",
                  },
                ],
              },
            ],
          },
          {
            label: "SKIN TYPE",
            href: "#",
            subItems: [
              { label: "Oily", href: "/skin-type/oily" },
              { label: "Dry", href: "/skin-type/dry" },
              { label: "Combination", href: "/skin-type/combination" },
              { label: "Normal", href: "/skin-type/normal" },
            ],
          },
          {
            label: "SKIN CONCERN",
            href: "#",
            subItems: [
              { label: "Acne", href: "/skin-concern/acne" },
              {
                label: "Anti-Aging / Wrinkles",
                href: "/skin-concern/anti-aging-wrinkles",
              },
              {
                label: "Dryness / Hydration",
                href: "/skin-concern/dryness-hydration",
              },
              {
                label: "Oil Control / Pores",
                href: "/skin-concern/oil-control-pores",
              },
              { label: "Pigmentation", href: "/skin-concern/pigmentation" },
              { label: "Redness", href: "/skin-concern/redness" },
              { label: "Sensitive", href: "/skin-concern/sensitive" },
            ],
          },
        ],
      },
      {
        label: "Best Sellers",
        href: "/product-tag/best-sellers?q=Best+Seller",
        image: {
          src: "/images/featured/hanyul.jpg",
          title: "HANYUL",
          url: "/brands/hanyul",
        },
      },
      {
        label: "Routines",
        href: "#",
        images: [
          {
            src: "https://beautybarn.in/wp-content/uploads/2021/06/conscious-beauty-header.jpg",
            title: "Conscious Beauty",
            url: "https://beautybarn.in/conscious-beauty/",
          },
          {
            src: "https://beautybarn.in/wp-content/uploads/2021/06/conscious-beauty-header.jpg",
            title: "Conscious Beauty",
            url: "https://beautybarn.in/conscious-beauty/",
          },
        ],
        subItems: [
          {
            label: "",
            href: "",
            subItems: [
              {
                label: "Pigmentation/Melasma/Dark Spots",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Pigmentation/Melasma/Dark Spots%22]}",
              },
              {
                label: "Anti-Aging/Fine Lines/Sun Spots",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Anti-Aging/Fine Lines/Sun Spots%22]}",
              },
              {
                label: "Acne-Prone Skin / Severe Breakouts / Scars",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Acne-Prone Skin / Severe Breakouts / Scars%22]}",
              },
              {
                label: "Dry/Dull/Tired/Dehydrated Skin",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Dry/Dull/Tired/Dehydrated Skin%22]}",
              },
              {
                label: "Oily Skin/Blackheads/Clogged, Enlarged Pores",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Oily Skin/Blackheads/Clogged, Enlarged Pores%22]}",
              },
              {
                label: "Combination Skin",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Combination Skin%22]}",
              },
              {
                label: "Sensitive/Redness-Prone/Rosacea Skin",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Sensitive/Redness-Prone/Rosacea Skin%22]}",
              },
              {
                label: "Beginner's Skincare",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Beginner's Skincare%22]}",
              },
              {
                label: "Teen Skincare",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Teen Skincare%22]}",
              },
              {
                label: "Men's Skincare",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Men's Skincare%22]}",
              },
            ],
          },
        ],
      },
      { label: "Hot Deals", href: "/product-tag/hot-deals?q=Hot+Deals" },
      {
        label: "Brands",
        href: "/brands",
        subItems: [
          {
            label: "Featured Brands",
            href: "/brands",
            subItems: [
              { label: "By Wishtrend", href: "/brands/bywishtrend" },
              { label: "COSRX", href: "/brands/cosrx" },
              { label: "Klairs", href: "/brands/klairs" },
              { label: "I'm From", href: "/brands/im-from" },
              { label: "Isntree", href: "/brands/isntree" },
              {
                label: "I'm sorry for my skin",
                href: "/brands/im-sorry-for-my-skin",
              },
            ],
          },
          {
            label: "More Brands",
            href: "/brands",
            subItems: [
              {
                label: "Beauty of Joseon",
                href: "/brands/beauty-of-joseon",
              },
              { label: "Benton", href: "/brands/benton" },
              { label: "Etude House", href: "/brands/etudehouse" },
              { label: "Haruharu", href: "/brands/haruharu" },
            ],
          },
          {
            label: "\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B",
            href: "#",
            subItems: [
              { label: "Heimish", href: "/brands/heimish" },
              { label: "Holika Holika", href: "/brands/holika-holika" },
              { label: "JMsolution", href: "/brands/jmsolution" },
              { label: "Jumiso", href: "/brands/jumiso" },
            ],
          },
          {
            label: "\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B\u200B",
            href: "#",
            subItems: [
              { label: "Laneige", href: "/brands/laneige" },
              { label: "Lilybyred", href: "/brands/lilybyred" },
              { label: "Medi-Peel", href: "/brands/medi-peel" },
              { label: "SOME BY MI", href: "/brands/somebymi" },
            ],
          },
        ],
      },
      { label: "Blog", href: "https://blog.beautybarn.in" },
      { label: "Rewards", href: "/rewards" },
      { label: "Ask Us", href: "/consult-with-our-beauty-experts" },
    ],
    []
  )

  const renderSubItems = (
    subItems: MenuItem[],
    images?: Array<{ src: string; title: string; url: string }>
  ) => {
    return (
      <div className='container mx-auto py-6 flex gap-8 items-start'>
        {/* Left Section (Text Items) */}
        <div className='w-3/4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8'>
          {subItems.map((subItem) => (
            <div key={subItem.href} className='space-y-4'>
              <h3 className='text-xs font-bold tracking-wider text-gray-500 uppercase mb-3'>
                {subItem.label}
              </h3>
              {subItem.subItems && (
                <ul className='space-y-2.5'>
                  {subItem.subItems.map((item) => (
                    <li key={item.href}>
                      {item.subItems ? (
                        <div className='mb-2'>
                          <Anchor
                            underline='hover'
                            className='text-sm font-medium text-gray-900'
                            component={Link}
                            href={item.href}
                            target={
                              item.href.startsWith("https")
                                ? "_blank"
                                : undefined
                            }
                          >
                            {item.label}
                          </Anchor>
                          <ul className='mt-1 ml-2 space-y-1'>
                            {item.subItems.map((subItem) => (
                              <li key={subItem.href}>
                                <Anchor
                                  underline='hover'
                                  className='text-sm text-gray-600 hover:text-gray-900'
                                  component={Link}
                                  href={subItem.href}
                                  target={
                                    subItem.href.startsWith("https")
                                      ? "_blank"
                                      : undefined
                                  }
                                >
                                  {subItem.label}
                                </Anchor>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <Anchor
                          underline='hover'
                          className='text-sm text-gray-600 hover:text-gray-900'
                          component={Link}
                          href={item.href}
                          target={
                            item.href.startsWith("https") ? "_blank" : undefined
                          }
                        >
                          {item.label}
                        </Anchor>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Right Section (Images) */}
        {images && images.length > 0 && (
          <div className='w-[60%] flex gap-10 justify-end'>
            {images.map((image, index) => (
              <Link
                key={index}
                href={image.url}
                className='block aspect-[4/3] relative group overflow-hidden rounded-lg'
              >
                <Image
                  width={360}
                  height={240}
                  src={image.src}
                  alt={image.title}
                  className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg'
                />

                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4'>
                  <span className='text-white font-medium'>{image.title}</span>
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
        {item.subItems && (
          <div className='absolute left-0 right-0 bg-white shadow-lg border-t'>
            {renderSubItems(item.subItems, item.images)}
          </div>
        )}
      </Menu>
    ))
  }

  return (
    <>
      <div className='bg-primary hidden md:block sticky top-0 z-30'>
        <div className='relative'>
          <div className='container mx-auto flex items-center justify-start gap-8 text-sm'>
            {renderTopLevelCategories()}
          </div>
        </div>
      </div>

      {pathname === "/" && (
        <div className='sticky top-0 z-30 md:hidden bg-primary'>
          <ScrollArea h={40} className='w-full'>
            <div className='flex container gap-2 py-2'>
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
          </ScrollArea>
        </div>
      )}
    </>
  )
}

export default LowerNavbar

"use client"

import { Anchor, Button, Divider } from "@mantine/core"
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
  row?: number
  isNewSection?: boolean // 💡 start a new visual column
  hasDivider?: boolean // 💡 draw a border below this group
}

const urlEncode = (str: string) => {
  return encodeURIComponent(str)
}

const LowerNavbar: FC = () => {
  const pathname = usePathname()

  const menuItems = useMemo<MenuItem[]>(
    () => [
      {
        label: "What's New",
        href: "/search?sortBy=new",
      },
      {
        label: "Skin",
        href: "#",

        subItems: [
          {
            label: "Shop by Concern",
            href: "#",
            isNewSection: true,
            row: 0,
            subItems: [
              {
                label: "Acne",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Best Acne Spots Treatment"
                )}"]}`,
              },
              {
                label: "Fine lines & wrinkles",
                href: `/product-tag/ageing-routine/`,
              },
              {
                label: "Dryness",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Dry"
                )}"]}`,
              },
              {
                label: "Pigmentation",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Pigmentation Skin Care Products"
                )}"]}`,
              },
              {
                label: "Brightening",
                href: `/search?q=Brightening`,
              },
              {
                label: "Dullness",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Dullness"
                )}"]}`,
              },
              {
                label: "Visible Pores",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Open Pores / Oil Control Skin Care Products"
                )}"]}`,
              },
              {
                label: "Redness",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Facial Redness Reducing Products"
                )}"]}`,
              },
              {
                label: "Hydration & Barrier Care",
                href: `/search?q=Brightening`,
              },
            ],
          },
          {
            label: "Shop by Skin Type",
            href: "#",
            row: 1,

            subItems: [
              {
                label: "Oily Skin",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Oily"
                )}"]}`,
              },
              {
                label: "Dry Skin",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Dry"
                )}"]}`,
              },
              {
                label: "Normal Skin",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Normal"
                )}"]}`,
              },
              {
                label: "Combination Skin",
                href: `/search?attributes={"SKIN_TYPE":["${urlEncode(
                  "Combination"
                )}"]}`,
              },
              {
                label: "Sensitive Skin",
                href: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
                  "Sensitive Skin Products"
                )}"]}`,
              },
            ],
          },
          // {
          //   label: "Shop by Ingredients",
          //   href: "#",
          //   row: 1,
          //   subItems: [
          //     {
          //       label: "Vitamin C",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Vitamin C"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Salicylic Acid",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Salicylic Acid"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Retinol",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Retinol"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Ceramide",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Ceramide"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Niacinamide",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Niacinamide"
          //       )}"]}`,
          //     },
          //   ],
          // },
          {
            label: "Cleansers",
            href: "#",
            row: 2,
            subItems: [
              {
                label: "Oil Cleansers & Balms",
                href: `/search?q=cleanser+oil`,
              },
              {
                label: "Face Wash",
                href: `/search?q=face+wash`,
              },
            ],
          },
          {
            label: "Toners",
            href: "#",
            row: 2,
            subItems: [
              {
                label: "Face Toners",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Facial Mists & Toners"
                )}"]}`,
              },
              {
                label: "Mist",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Facial Mists & Toners"
                )}"]}`,
              },
            ],
          },
          {
            label: "Treatments",
            href: "#",
            row: 2,
            subItems: [
              {
                label: "Serums & Ampoule",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Face Serum & Ampoule"
                )}"]}`,
              },
              {
                label: "Spot Treatments",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Best Acne Spots Treatment"
                )}"]}`,
              },
            ],
          },
          {
            label: "Sun Care",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Sunscreen",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Sunscreen"
                )}"]}`,
              },
            ],
          },
          {
            label: "Moisturisers",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Gels",
                href: `/search?q=gel`,
              },
              {
                label: "Creams",
                href: `/search?q=creams`,
              },
            ],
          },
          {
            label: "Eye Cream",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Eye Cream",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Eye Creams & Serums"
                )}"]}`,
              },
            ],
          },
          {
            label: "Masks",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Sheet Masks",
                href: `/search?q=sheet+mask`,
              },
              {
                label: "Wash off mask",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Sheet & Wash-Off Face Masks"
                )}"]}`,
              },
            ],
          },
          {
            label: "Makeup and Tools",
            href: "#",
            row: 4,
            subItems: [
              {
                label: "Makeup and Tools",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Makeup and Tools"
                )}"]}`,
              },
            ],
          },
          {
            label: "Exfoliators",
            href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
              "Chemical & Physical Exfoliator"
            )}"]}`,
            row: 4,
            subItems: [
              {
                label: "Physical Scrub",
                href: `/search?q=scrub`,
              },
              {
                label: "Chemical Exfoliators",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Chemical & Physical Exfoliator"
                )}"]}`,
              },
            ],
          },
          {
            label: "Essences",
            href: "#",
            row: 4,
            subItems: [
              {
                label: "Essences",
                href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
                  "Essence Toner & serum"
                )}"]}`,
              },
            ],
          },
        ],
      },
      {
        label: "Makeup",
        href: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Makeup and Tools"
        )}"]}`,
      },
      {
        label: "Hair",
        href: "/search?q=hair",
      },
      {
        label: "Men’s Skincare",
        href: `/product-tag/mens-routine`,
      },
      {
        label: "Brands",
        href: "/brands",
      },
      {
        label: "Bestsellers",
        href: "/product-tag/bestsellers",
      },
      {
        label: "Travel Kits & Minis",
        href: "/product-tag/travel-kits-minis",
      },
      {
        label: "Bundles",
        href: "/product-tag/bundles",
      },
      {
        label: "Clearance",
        href: "/product-tag/last-chance-sale",
      },
      {
        label: "Sale",
        href: "/sale",
      },
      {
        label: "Offers",
        href: "/search?q=sale",
      },
    ],
    []
  )

  const renderSubItems = (subItems: MenuItem[], onClose: () => void) => {
    const groupedByRow: Record<number, MenuItem[]> = {}

    subItems.forEach((item) => {
      const row = item.row ?? 0
      if (!groupedByRow[row]) groupedByRow[row] = []
      groupedByRow[row].push(item)
    })

    return (
      <div className='container mx-auto py-6 px-4 overflow-x-auto'>
        <div className='flex gap-10'>
          {Object.values(groupedByRow).map((group, idx) => (
            <div key={idx} className='space-y-6 min-w-[180px] '>
              {group.map((subItem, i) => (
                <div key={i} className='space-y-3'>
                  {subItem.label && (
                    <h3 className='text-sm font-bold uppercase tracking-wide text-gray-800 mb-3'>
                      {subItem.label}
                    </h3>
                  )}

                  {subItem.subItems && (
                    <ul className='space-y-2'>
                      {subItem.subItems.map((item) => (
                        <li key={item.href}>
                          <Anchor
                            component={Link}
                            href={item.href}
                            onClick={onClose}
                            underline='hover'
                            className='text-sm text-gray-600 hover:text-black whitespace-nowrap'
                            target={
                              item.href.startsWith("https")
                                ? "_blank"
                                : undefined
                            }
                          >
                            <span className='flex items-center gap-2 mb-3'>
                              {item.label}
                              {item.label === "Salicylic Acid" && (
                                <span className='bg-[#FFE121] text-[10px] font-semibold px-1.5 py-0.5 rounded text-gray-800 no-underline hover:no-underline'>
                                  Trending
                                </span>
                              )}
                              {item.label === "Sheet Masks" && (
                                <span className='bg-[#E2F2FF] text-[10px] font-medium px-1.5 py-0.5 rounded border border-gray-300 text-gray-600 no-underline hover:no-underline'>
                                  Most Searched
                                </span>
                              )}
                            </span>
                          </Anchor>
                        </li>
                      ))}
                    </ul>
                  )}
                  {idx !== 0 && <Divider />}
                </div>
              ))}
            </div>
          ))}
        </div>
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
              style={{ zIndex: "99" }}
            >
              {renderSubItems(item.subItems, onClose)}
            </div>
          )
        }
      </Menu>
    ))
  }

  return (
    <>
      <div className='hidden sticky  py-3 top-18 w-full md:flex items-center lg:top-[75px] bg-white  z-30'>
        <div className='relative bg-white max-w-6xl mx-auto  rounded-lg flex items-center w-full text-black shadow-[0px_1px_17px_3px_rgba(139,139,139,0.25)]'>
          <div className='container mx-auto flex items-center justify-between p-0'>
            {/* Left: Top-level categories */}
            <div className='flex justify-between  w-full justify-center lg:items-center  text-sm flex-nowrap hide-scrollbar touch-pan-x'>
              {renderTopLevelCategories()}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default LowerNavbar

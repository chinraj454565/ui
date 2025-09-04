"use client"

import { FC, useState, useMemo } from "react"
import { RxChevronDown, RxChevronUp } from "react-icons/rx"
import { IoClose } from "react-icons/io5"
import Link from "next/link"
import clsx from "clsx"
import { urlEncode } from "@/libs/url-encode"
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai"
import { Divider } from "@mantine/core"
import { usePathname, useSearchParams } from "next/navigation"

interface SidebarItem {
  label: string
  href?: string
  subItems?: SidebarItem[]
}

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

const MobileNavbar: FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const menuItems = useMemo<MenuItem[]>(
    () => [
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

  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(new Set())

  const toggleExpand = (path: string) => {
    setExpandedPaths((prev) => {
      const newSet = new Set(prev)
      const isRootLevel = !path.includes("-")
      if (newSet.has(path)) {
        newSet.delete(path)
      } else {
        if (isRootLevel) {
          for (let p of newSet) {
            if (!p.includes("-")) newSet.delete(p)
          }
        }
        newSet.add(path)
      }
      return newSet
    })
  }

  const renderItems = (items: SidebarItem[], level = 0, parentPath = "") => (
    <ul className={clsx("space-y-1", level > 0 && "text-sm")}>
      {items.map((item, index) => {
        const fullPath =
          pathname +
          (searchParams.toString() ? `?${searchParams.toString()}` : "")
        const isExpanded = expandedPaths.has(fullPath)
        const isLeaf = !item.subItems

        const isActiveRoute = (() => {
          if (!item.href) return false

          const currentUrl = new URL(fullPath, "http://dummy")
          const targetUrl = new URL(item.href, "http://dummy")

          const currentAttrs = currentUrl.searchParams.get("attributes")
          const targetAttrs = targetUrl.searchParams.get("attributes")

          if (currentAttrs && targetAttrs) {
            try {
              return (
                JSON.stringify(JSON.parse(decodeURIComponent(currentAttrs))) ===
                JSON.stringify(JSON.parse(decodeURIComponent(targetAttrs)))
              )
            } catch {
              return false
            }
          }

          // fallback to direct path + query comparison
          return fullPath === item.href
        })()

        return (
          <li key={item.label}>
            {level === 0 && <Divider className='my-1' />}
            <div
              className='flex justify-between items-center py-2 transition-colors cursor-pointer'
              onClick={(e) => {
                if (!(e.target as HTMLElement).closest("a")) {
                  toggleExpand(fullPath)
                }
              }}
            >
              {item.href ? (
                <Link href={item.href} onClick={onClose}>
                  <span
                    className={clsx(
                      "font-medium inline-block",
                      isActiveRoute
                        ? "text-black border-b-2 border-red-500" // ✅ underline only active route
                        : level > 1
                        ? "text-gray-400"
                        : "text-gray-800"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              ) : (
                <span
                  className={clsx(
                    "font-medium inline-block",
                    isExpanded
                      ? "text-black"
                      : level > 1
                      ? "text-gray-400"
                      : "text-gray-800"
                  )}
                >
                  {item.label}
                </span>
              )}

              {item.subItems && (
                <span className='p-1'>
                  {level === 0 ? (
                    isExpanded ? (
                      <RxChevronUp className='w-4 h-4' />
                    ) : (
                      <RxChevronDown className='w-4 h-4' />
                    )
                  ) : isExpanded ? (
                    <AiOutlineMinus className='w-4 h-4' />
                  ) : (
                    <AiOutlinePlus className='w-4 h-4' />
                  )}
                </span>
              )}
            </div>

            {item.subItems && (
              <div
                className={clsx(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  isExpanded ? "max-h-[1000px]" : "max-h-0"
                )}
              >
                {renderItems(item.subItems, level + 1, fullPath)}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )

  return (
    <div
      className={clsx(
        "fixed inset-0 z-[100] bg-black/50 transition-opacity duration-300 ",
        {
          "opacity-100 visible": isOpen,
          "opacity-0 invisible": !isOpen,
        }
      )}
      onClick={onClose}
    >
      <aside
        className={clsx(
          "bg-white w-[90%] max-w-xs h-full p-4 overflow-y-auto transition-transform duration-300",
          {
            "translate-x-0": isOpen,
            "-translate-x-full": !isOpen,
          }
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex justify-between items-center mb-4'>
          <Link href={"/search?sortBy=new"} onClick={onClose}>
            What&apos;s New
          </Link>
          <button onClick={onClose}>
            <IoClose className='w-6 h-6' />
          </button>
        </div>

        {renderItems(menuItems)}
      </aside>
    </div>
  )
}

export default MobileNavbar

"use client"

import { FC, useState, useMemo } from "react"
import { RxChevronDown, RxChevronUp } from "react-icons/rx"
import { IoClose } from "react-icons/io5"
import Link from "next/link"
import clsx from "clsx"
import { urlEncode } from "@/libs/url-encode"
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai"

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
  // Updated sidebar items
  const menuItems = useMemo<MenuItem[]>(
    () => [
      {
        label: "Shop All",
        href: "/search",
        images: [
          {
            src: "/consciuosBeauty.png",
            title: "Conscious Beauty",
            url: "/conscious-beauty",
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
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({})

  const toggleExpand = (title: string) => {
    setExpanded((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  const renderItems = (items: SidebarItem[], level = 0) => (
    <ul className={clsx("space-y-1", level > 0 && "text-sm")}>
      {items.map((item) => {
        const isActive = expanded[item.label]
        const isLeaf = !item.subItems

        return (
          <li key={item.label}>
            <div className='flex justify-between items-center py-2 transition-colors'>
              {item.href ? (
                <Link href={item.href} onClick={onClose}>
                  <span
                    className={clsx(
                      "font-medium inline-block",
                      isActive
                        ? "text-black border-b-2 border-red-500"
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
                    isActive
                      ? "text-black border-b-2 border-red-500"
                      : level > 1
                      ? "text-gray-400"
                      : "text-gray-800"
                  )}
                >
                  {item.label}
                </span>
              )}

              {item.subItems && (
                <button
                  onClick={() => toggleExpand(item.label)}
                  className='p-1'
                >
                  {level === 0 ? (
                    isActive ? (
                      <RxChevronUp className='w-4 h-4' />
                    ) : (
                      <RxChevronDown className='w-4 h-4' />
                    )
                  ) : isActive ? (
                    <AiOutlineMinus className='w-4 h-4' />
                  ) : (
                    <AiOutlinePlus className='w-4 h-4' />
                  )}
                </button>
              )}
            </div>

            {item.subItems && (
              <div
                className={clsx(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  isActive ? "max-h-[1000px]" : "max-h-0"
                )}
              >
                {isActive && renderItems(item.subItems, level + 1)}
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
        "fixed inset-0 z-[100] bg-black/50 transition-opacity duration-300",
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
          <h3 className='text-sm text-gray-600 uppercase'>Menu</h3>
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

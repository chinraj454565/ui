"use client"

import { Anchor, Button, ScrollArea } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FC, useMemo } from "react"
import Menu from "../../ui/menu"

interface MenuItem {
  label: string
  href: string
  subItems?: MenuItem[]
}

const LowerNavbar: FC = () => {
  const pathname = usePathname()

  const menuItems = useMemo<MenuItem[]>(
    () => [
      {
        label: "Shop All",
        href: "/search",

        subItems: [
          {
            label: "Shop",
            href: "/search",
            subItems: [
              { label: "All Products", href: "/search" },
              { label: "New Arrivals", href: "/search?sortBy=new" },
              { label: "Best Sellers", href: "/search?sortBy=top-rated" },
            ],
          },
          {
            label: "Skin Care",
            href: "#",
            subItems: [
              {
                label: "Double Cleansing Products",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Double%20Cleansing%20Products%22]}",
              },
              {
                label: "Exfoliators",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Exfoliators%22]}",
              },
              {
                label: "Toners",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Toners%22]}",
              },
              {
                label: "Essences",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Essences%22]}",
              },
              {
                label: "Serums & Ampoules",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Serums%20%26%20Ampoules%22]}",
              },
              {
                label: "Masks",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Masks%22]}",
              },
              {
                label: "Eye Creams & Serums",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Eye%20Creams%20%26%20Serums%22]}",
              },
              {
                label: "Moisturizers",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Moisturizers%22]}",
              },
              {
                label: "Sunscreen",
                href: "/search?q=&attributes={%22SK_CON%22:[%22Sunscreen%22]}",
              },
            ],
          },
          {
            label: "Skin Concern",
            href: "#",
            subItems: [
              {
                label: "Effective Skin Care Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Effective%20Skin%20Care%20Products%22]}",
              },
              {
                label: "Best Anti-Aging Products Online",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Best%20Anti-Aging%20Products%20Online%22]}",
              },
              {
                label: "Hydrating Dry Skin Care Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Hydrating%20Dry%20Skin%20Care%20Products%22]}",
              },
              {
                label: "Oily Skin Care Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Oily%20Skin%20Care%20Products%22]}",
              },
              {
                label: "Acne Control Skin Care Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Acne%20Control%20Skin%20Care%20Products%22]}",
              },
              {
                label: "Pigmentation Skin Care Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Pigmentation%20Skin%20Care%20Products%22]}",
              },
              {
                label: "Facial Redness Reducing Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Facial%20Redness%20Reducing%20Products%22]}",
              },
              {
                label: "Sensitive Skin Products",
                href: "/search?q=&attributes={%22SKIN_CON%22:[%22Sensitive%20Skin%20Products%22]}",
              },
            ],
          },
          {
            label: "Skin Type",
            href: "#",
            subItems: [
              {
                label: "Oily",
                href: "/search?q=&attributes={%22SKIN_TY%22:[%22Oily%22]}",
              },
              {
                label: "Dry",
                href: "/search?q=&attributes={%22SKIN_TY%22:[%22Dry%22]}",
              },
              {
                label: "Combination",
                href: "/search?q=&attributes={%22SKIN_TY%22:[%22Combination%22]}",
              },
              {
                label: "Normal",
                href: "/search?q=&attributes={%22SKIN_TY%22:[%22Normal%22]}",
              },
            ],
          },
        ],
      },
      {
        label: "Best Sellers",
        href: "/product-tag/best-sellers?q=Best+Seller",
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
          <div className='flex'>{renderSubItems(item.subItems)}</div>
        )}
      </Menu>
    ))
  }

  const renderSubItems = (subItems: MenuItem[]) => {
    return (
      <div
        className='grid gap-4'
        style={{ gridTemplateColumns: `repeat(${subItems.length}, 1fr)` }}
      >
        {subItems.map((subItem) => (
          <div key={subItem.href}>
            <Anchor
              underline='hover'
              className='text-sm text-black font-semibold'
              component={Link}
              href={subItem.href}
              target={subItem.href.startsWith("https") ? "_blank" : undefined}
            >
              {subItem.label}
            </Anchor>
            {subItem.subItems && (
              <ul className='mt-2'>
                {subItem.subItems.map((item) => (
                  <li key={item.href}>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href={item.href}
                      target={
                        item.href.startsWith("https") ? "_blank" : undefined
                      }
                    >
                      {item.label}
                    </Anchor>
                    {item.subItems && (
                      <ul className='mt-1 ml-2'>
                        {item.subItems.map((subItem) => (
                          <li key={subItem.href}>
                            <Anchor
                              underline='hover'
                              className='text-sm text-gray-600'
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
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <>
      <div className='bg-primary hidden mb-2 md:flex items-center'>
        <div className='relative w-full'>
          <div className='container flex'>{renderTopLevelCategories()}</div>
        </div>
      </div>
      {pathname === "/" && (
        <ScrollArea h={40} className='w-full md:hidden mt-3'>
          <div className='flex container gap-2'>
            {menuItems.map((item) => (
              <Button
                component={Link}
                radius='sm'
                size='compact-sm'
                variant='default'
                key={item.href}
                href={item.href}
                target={item.href.startsWith("https") ? "_blank" : undefined}
                className='w-full overflow-visible shadow-md'
              >
                {item.label}
              </Button>
            ))}
          </div>
        </ScrollArea>
      )}
    </>
  )
}

export default LowerNavbar

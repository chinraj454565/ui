"use client"

import { Anchor, Button, Grid, ScrollArea } from "@mantine/core"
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
        href: "/shop/all",

        subItems: [
          {
            label: "Shop",
            href: "/shop",
            subItems: [
              { label: "All Products", href: "/shop/all-products" },
              { label: "New Arrivals", href: "/shop/new-arrivals" },
              { label: "Best Sellers", href: "/shop/best-sellers" },
            ],
          },
          {
            label: "Skin Care",
            href: "/shop/skin-care",
            subItems: [
              {
                label: "Double Cleansing Products",
                href: "/shop/skin-care/double-cleansing",
              },
              { label: "Exfoliators", href: "/shop/skin-care/exfoliators" },
              { label: "Toners", href: "/shop/skin-care/toners" },
              { label: "Essences", href: "/shop/skin-care/essences" },
              {
                label: "Serums & Ampoules",
                href: "/shop/skin-care/serums-ampoules",
              },
              { label: "Masks", href: "/shop/skin-care/masks" },
              {
                label: "Eye Creams & Serums",
                href: "/shop/skin-care/eye-creams-serums",
              },
              { label: "Moisturizers", href: "/shop/skin-care/moisturizers" },
              { label: "Sunscreen", href: "/shop/skin-care/sunscreen" },
            ],
          },
          {
            label: "Skin Concern",
            href: "/shop/skin-concern",
            subItems: [
              {
                label: "Effective Skin Care Products",
                href: "/shop/skin-concern/effective-skin-care",
              },
              {
                label: "Best Anti-Aging Products Online",
                href: "/shop/skin-concern/anti-aging",
              },
              {
                label: "Hydrating Dry Skin Care Products",
                href: "/shop/skin-concern/dry-skin",
              },
              {
                label: "Oily Skin Care Products",
                href: "/shop/skin-concern/oily-skin",
              },
              {
                label: "Acne Control Skin Care Products",
                href: "/shop/skin-concern/acne-control",
              },
              {
                label: "Pigmentation Skin Care Products",
                href: "/shop/skin-concern/pigmentation",
              },
              {
                label: "Facial Redness Reducing Products",
                href: "/shop/skin-concern/redness",
              },
              {
                label: "Sensitive Skin Products",
                href: "/shop/skin-concern/sensitive-skin",
              },
            ],
          },
          {
            label: "Skin Type",
            href: "/shop/skin-type",
            subItems: [
              { label: "Oily", href: "/shop/skin-type/oily" },
              { label: "Dry", href: "/shop/skin-type/dry" },
              { label: "Combination", href: "/shop/skin-type/combination" },
              { label: "Normal", href: "/shop/skin-type/normal" },
            ],
          },
        ],
      },
      {
        label: "Best Sellers",
        href: "/best-sellers",
      },
      {
        label: "Routines",
        href: "/routines",
        subItems: [
          { label: "Power Duos", href: "/makeup/power-duos" },
          { label: "Value Sets", href: "/makeup/value-sets" },
          { label: "Minis & Samples", href: "/makeup/minis-samples" },
          { label: "Makeup for Teens", href: "/makeup/teens" },
        ],
      },
      { label: "Hot Deals", href: "/hot-deals" },
      {
        label: "Brands",
        href: "/brands",
        subItems: [
          {
            label: "Featured Brands",
            href: "/brands/featured",
            subItems: [
              { label: "By Wishtrend", href: "/brands/by-wishtrend" },
              { label: "COSRX", href: "/brands/cosrx" },
              { label: "Klairs", href: "/brands/klairs" },
              { label: "I'm From", href: "/brands/im-from" },
              { label: "Isntree", href: "/brands/isntree" },
              { label: "Pyunkang Yul", href: "/brands/pyunkang-yul" },
            ],
          },
          {
            label: "More Brands",
            href: "/brands/more",
            subItems: [
              { label: "Rovectin", href: "/brands/rovectin" },
              { label: "Skin&Lab", href: "/brands/skin-and-lab" },
              { label: "Troiareuke", href: "/brands/troiareuke" },
              {
                label: "Moistfull Collagen",
                href: "/brands/moistfull-collagen",
              },
              { label: "Beauty of Joseon", href: "/brands/beauty-of-joseon" },
              { label: "Etude House", href: "/brands/etude-house" },
              { label: "Heimish", href: "/brands/heimish" },
              { label: "Holika Holika", href: "/brands/holika-holika" },
            ],
          },
        ],
      },
      { label: "Blog", href: "/blog" },
      { label: "Rewards", href: "/rewards" },
      { label: "Ask Us", href: "/ask-us" },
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
      >
        {item.subItems && (
          <div className='flex'>{renderSubItems(item.subItems)}</div>
        )}
      </Menu>
    ))
  }

  const renderSubItems = (subItems: MenuItem[]) => {
    return (
      <Grid gutter='md'>
        {subItems.map((subItem) => (
          <Grid.Col key={subItem.href} span={12 / subItems.length}>
            <Anchor
              underline='hover'
              className='text-sm text-black font-semibold'
              component={Link}
              href={subItem.href}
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
                    >
                      {item.label}
                    </Anchor>
                  </li>
                ))}
              </ul>
            )}
          </Grid.Col>
        ))}
      </Grid>
    )
  }

  return (
    <>
      <div className='bg-primary hidden mb-4 md:flex items-center'>
        <div className='relative w-full'>
          <div className='container flex'>{renderTopLevelCategories()}</div>
        </div>
      </div>
      {pathname === "/" && (
        <ScrollArea h={60} className='w-full md:hidden mt-3'>
          <div className='flex container gap-2'>
            {menuItems.map((item) => (
              <Button
                component={Link}
                variant='default'
                key={item.href}
                href={item.href}
                className='w-full overflow-visible'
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

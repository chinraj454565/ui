"use client"

import { Anchor, Button, ScrollArea } from "@mantine/core"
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
              { label: "New Arrivals", href: "/new-arrivals" },
              { label: "Best Sellers", href: "/best-sellers" },
              { label: "Travel Kits & Minis", href: "/travel-kits" },
              { label: "Bundles", href: "/bundles" },
              { label: "Merch", href: "/merch" },
              { label: "Sale", href: "/sale" },
            ],
          },
          {
            label: "SKIN CARE",
            href: "#",
            subItems: [
              { label: "Double Cleansing Products", href: "/double-cleansing" },
              { label: "Exfoliators", href: "/exfoliators" },
              { label: "Toners", href: "/toners" },
              { label: "Essences", href: "/essences" },
              { label: "Serums & Ampoules", href: "/serums-ampoules" },
              { label: "Masks", href: "/masks" },
              {
                label: "Best Acne Spots Treatment",
                href: "/acne-spots-treatment",
              },
              { label: "Eye Creams & Serums", href: "/eye-creams-serums" },
              { label: "Moisturizers", href: "/moisturizers" },
              { label: "Sunscreen", href: "/sunscreen" },
              { label: "Hair and Body", href: "/hair-body" },
              { label: "Makeup and Tools", href: "/makeup-tools" },
            ],
          },
          {
            label: "SKIN CONCERN",
            href: "#",
            subItems: [
              { label: "Acne Prone Skin", href: "/acne-prone" },
              { label: "Anti-Aging", href: "/anti-aging" },
              { label: "Dry & Dehydrated Skin", href: "/dry-dehydrated" },
              { label: "Oily Skin & Enlarged Pores", href: "/oily-pores" },
              { label: "Pigmentation & Dark Spots", href: "/pigmentation" },
              { label: "Redness & Irritated Skin", href: "/redness" },
              { label: "Sensitive Skin", href: "/sensitive" },
            ],
          },
          {
            label: "SKIN TYPE",
            href: "#",
            subItems: [
              { label: "Oily", href: "/oily" },
              { label: "Dry", href: "/dry" },
              { label: "Combination", href: "/combination" },
              { label: "Normal", href: "/normal" },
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
          // {
          //   src: "https://beautybarn.in/wp-content/uploads/2021/06/conscious-beauty-header.jpg",
          //   title: "Conscious Beauty",
          //   url: "https://beautybarn.in/conscious-beauty/",
          // },
        ],
        subItems: [
          {
            label: "",
            href: "",
            subItems: [
              {
                label: "Pigmentation / Melasma / Dark Spots",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Pigmentation/Melasma/Dark Spots%22]}",
              },
              {
                label: "Anti-Aging / Fine Lines / Sun Spots",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Anti-Aging/Fine Lines/Sun Spots%22]}",
              },
              {
                label: "Acne-Prone Skin / Severe Breakouts / Scars",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Acne-Prone Skin / Severe Breakouts / Scars%22]}",
              },
              {
                label: "Dry / Dull / Tired / Dehydrated Skin",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Dry/Dull/Tired/Dehydrated Skin%22]}",
              },
              {
                label: "Oily Skin / Blackheads / Clogged, Enlarged Pores",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Oily Skin/Blackheads/Clogged, Enlarged Pores%22]}",
              },
              {
                label: "Combination Skin",
                href: "/search?q=&attributes={%22ROUTINE%22:[%22Combination Skin%22]}",
              },
              {
                label: "Sensitive / Redness-Prone / Rosacea Skin",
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
            href: "/brands/featured",
            subItems: [
              { label: "By Whitbread", href: "/brands/by-whitbread" },
              { label: "I'm from", href: "/brands/im-from" },
              { label: "Inaree", href: "/brands/inaree" },
              { label: "Dear Klairs", href: "/brands/dear-klairs" },
              { label: "Caux", href: "/brands/caux" },
              { label: "AXIS-Y", href: "/brands/axis-y" },
              { label: "VT Cosmetics", href: "/brands/vt-cosmetics" },
            ],
          },
          {
            label: "More",
            href: "/brands/more",
            subItems: [
              { label: "Beauty of Jaxson", href: "/brands/beauty-of-jaxson" },
              { label: "Benton", href: "/brands/benton" },
              { label: "Etude House", href: "/brands/etude-house" },
              { label: "Halka Halka", href: "/brands/halka-halka" },
              { label: "JMtsolution", href: "/brands/jmtsolution" },
            ],
          },
          {
            label: "",
            href: "#",
            subItems: [
              { label: "Loneige", href: "/brands/loneige" },
              { label: "Lilybyred", href: "/brands/lilybyred" },
              { label: "Medicube", href: "/brands/medicube" },
              { label: "Maldroom", href: "/brands/maldroom" },
              { label: "Priseda", href: "/brands/priseda" },
            ],
          },
          {
            label: "SKINIO04",
            href: "/brands/skinio04",
            subItems: [
              { label: "SOME BY MI", href: "/brands/some-by-mi" },
              { label: "Spot Patch", href: "/brands/spot-patch" },
            ],
          },
          {
            label: "EXCLUSIVE",
            href: "/brands/exclusive",
            subItems: [
              { label: "Amoilia Beauty", href: "/brands/amoilia-beauty" },
              { label: "ILIMI", href: "/brands/ilimi" },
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
    images?: Array<{ src: string; title: string; url: string }>,
    onClose?: () => void
  ) => {
    return (
      <div className='container mx-auto py-6 flex flex-col md:flex-row gap-8'>
        {/* Left Section (Text Items) */}
        <div className='flex-1 grid grid-cols-2 md:grid-cols-4 gap-6'>
          {subItems.map((subItem) => (
            <div key={subItem.href} className='space-y-4'>
              <h3 className='text-xs font-bold tracking-wider text-gray-500 uppercase mb-3'>
                {subItem.label}
              </h3>
              {subItem.subItems && (
                <ul className='space-y-2.5'>
                  {subItem.subItems.map((item) => (
                    <li key={item.href}>
                      <Anchor
                        underline='hover'
                        className='text-sm text-gray-600 hover:text-gray-900 whitespace-nowrap'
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
            <div className='absolute left-0 right-0 bg-white shadow-lg border-t'>
              {renderSubItems(item.subItems, item.images, onClose)}
            </div>
          )
        }
      </Menu>
    ))
  }

  return (
    <>
      <div className='bg-primary hidden md:block sticky top-0 z-30'>
        <div className='relative bg-[#D93C7F] text-white'>
          <div className='container mx-auto flex items-center justify-between p-0'>
            {/* Left: Top-level categories */}
            <div className='flex items-center gap-8 text-sm flex-nowrap'>
              {renderTopLevelCategories()}
            </div>

            {/* Right: Social Icons */}
            <div className='flex items-center gap-4 text-sm'>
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

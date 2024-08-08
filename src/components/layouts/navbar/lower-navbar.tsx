"use client"
import { Anchor, Button, ScrollArea } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { FC } from "react"
import Menu from "../../ui/menu"

interface LowerNavbarProps {}

const links = [
  {
    label: "New",
    href: "/new/all",
  },
  {
    label: "Brands",
    href: "/brands/a-z",
  },
  {
    label: "Makeup",
    href: "/product-category/makeup",
  },
  {
    label: "Skincare",
    href: "/product-category/skincare",
  },
  {
    label: "Hair",
    href: "/product-category/hair",
  },
  {
    label: "Fragrance",
    href: "/product-category/fragrance",
  },
  {
    label: "Tools & Brushes",
    href: "/product-category/tools-brushes",
  },
  {
    label: "Bath & Body",
    href: "/product-category/bath-body",
  },
  {
    label: "Mini Size",
    href: "/product-category/mini-size",
  },
  {
    label: "Gifts & Gift Cards",
    href: "/product-category/gifts",
  },
  {
    label: "Beauty Under ₹20",
    href: "/product-category/under-20",
  },
  {
    label: "Sale & Offers",
    href: "/product-category/sale",
  },
]

const LowerNavbar: FC<LowerNavbarProps> = () => {
  const pathname = usePathname()
  return (
    <>
      <div className='bg-primary hidden  mb-4 md:flex items-center'>
        <div className='relative w-full'>
          <div className='container flex'>
            <Menu render={"New"}>
              <div className='flex '>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/all'
                    >
                      All New
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/just-dropped'
                    >
                      Just Dropped
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/makeup'
                    >
                      New Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/skincare'
                    >
                      New Skincare
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/hair-care'
                    >
                      New Hair Care
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/fragrance'
                    >
                      New Fragrance
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/bath-body'
                    >
                      New Bath & Body
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/product-category/tools-brushes'
                    >
                      New Tools & Brushes
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/next-big-thing'
                    >
                      The Next Big Thing
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/bestsellers'
                    >
                      Bestsellers
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/trending'
                    >
                      Trending on Social
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/refillable'
                    >
                      Refillable Beauty Products
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/buying-guides'
                    >
                      Buying Guides
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/clean-beauty'
                    >
                      Clean Beauty
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/planet-aware'
                    >
                      Planet Aware Beauty
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/fsa-hsa-eligible'
                    >
                      FSA & HSA Eligible
                    </Anchor>
                  </li>
                </ul>
                <div className='ml-auto w-1/4'>
                  <Image
                    src='/product.png'
                    alt='product'
                    className='w-full h-full rounded-md'
                    width={100}
                    height={100}
                  />
                </div>
                <div className=' w-1/4 ml-4'>
                  <Image
                    src='/marketing.webp'
                    alt='product'
                    quality={100}
                    className='w-full h-full rounded-md'
                    width={100}
                    height={100}
                  />
                </div>
              </div>
            </Menu>
            <Menu href='/brands' render={"Brands"}>
              <div className='flex'>
                <ul className='w-1/5'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/a-z'
                    >
                      Brands A-Z
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/sephora-collection'
                    >
                      Beauty Barn COLLECTION
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/new'
                    >
                      New Brands
                    </Anchor>
                  </li>
                  {/* Add more brands here */}
                </ul>
                <ul className='w-1/5'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/only-at-sephora'
                    >
                      Only At Beauty Barn
                    </Anchor>
                  </li>
                  {/* Add more "Only At Beauty Barn" brands here */}
                </ul>
                <ul className='w-1/5'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/affordable'
                    >
                      Affordable Brands
                    </Anchor>
                  </li>
                  {/* Add more affordable brands here */}
                </ul>
                <ul className='w-1/5'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/black-owned'
                    >
                      Black-Owned Brands
                    </Anchor>
                  </li>
                  {/* Add more Black-Owned brands here */}
                </ul>
                <ul className='w-1/5'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/brands/clean'
                    >
                      Clean at Beauty Barn
                    </Anchor>
                  </li>
                  {/* Add more Clean at Beauty Barn brands here */}
                </ul>
              </div>
            </Menu>
            <Menu href='/categories/makeup' render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-sets'
                    >
                      Face Sets
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/eye'
                    >
                      Eye
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eye-palettes'
                    >
                      Eye Palettes
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/mascara'
                    >
                      Mascara
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eyeliner'
                    >
                      Eyeliner
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eyebrow'
                    >
                      Eyebrow
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/false-eyelashes'
                    >
                      False Eyelashes
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eyeshadow'
                    >
                      Eyeshadow
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eyelash-serums'
                    >
                      Eyelash Serums
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eyebrow-serums'
                    >
                      Eyebrow Serums
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eye-primer'
                    >
                      Eye Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/eye/eye-sets'
                    >
                      Eye Sets
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/lip'
                    >
                      Lip
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-gloss'
                    >
                      Lip Gloss
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lipstick'
                    >
                      Lipstick
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-oil'
                    >
                      Lip Oil
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-plumper'
                    >
                      Lip Plumper
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-balms-treatments'
                    >
                      Lip Balms & Treatments
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/liquid-lipstick'
                    >
                      Liquid Lipstick
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-liner'
                    >
                      Lip Liner
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-stain'
                    >
                      Lip Stain
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/lip/lip-sets'
                    >
                      Lip Sets
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/cheek'
                    >
                      Cheek
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/blush'
                    >
                      Blush
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/bronzer'
                    >
                      Bronzer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/cheek-palettes'
                    >
                      Cheek Palettes
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/value-gift-sets'
                    >
                      Value & Gift Sets
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/makeup-palettes'
                    >
                      Makeup Palettes
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/brushes-applicators'
                    >
                      Brushes & Applicators
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/accessories'
                    >
                      Accessories
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/cheek/nail'
                    >
                      Nail
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/new'
                    >
                      New
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/bestsellers'
                    >
                      Bestsellers
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/clean-makeup'
                    >
                      Clean Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/vegan-makeup'
                    >
                      Vegan Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/mini-size'
                    >
                      Mini Size
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/value-size'
                    >
                      Value Size
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/refillable-makeup'
                    >
                      Refillable Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/sephora-collection'
                    >
                      Beauty Barn Collection
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/luxury-makeup'
                    >
                      Luxury Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/new/black-owned-brands-makeup'
                    >
                      Black-Owned Brands Makeup
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/help-me-choose'
                    >
                      Help Me Choose
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/help-me-choose/monochrome-makeup'
                    >
                      Monochrome Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/help-me-choose/easy-eye-makeup'
                    >
                      Easy Eye Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/help-me-choose/guide-to-foundations'
                    >
                      Guide To Foundations
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/help-me-choose/clean-makeup-guide'
                    >
                      Clean Makeup Guide
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/help-me-choose/no-makeup-makeup'
                    >
                      No Makeup Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/help-me-choose/super-natural-sculpting'
                    >
                      Super-Natural Sculpting
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Skincare"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/skincare/all'
                    >
                      All Skincare
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/skincare/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/cleanser'
                    >
                      Cleanser
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/moisturizer'
                    >
                      Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/treatment'
                    >
                      Treatment
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/mask'
                    >
                      Mask
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/sunscreen'
                    >
                      Sunscreen
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/eye-care'
                    >
                      Eye Care
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/lip-care'
                    >
                      Lip Care
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/face/face-sets'
                    >
                      Face Sets
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/skincare/body'
                    >
                      Body
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/body/body-wash'
                    >
                      Body Wash
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/body/body-lotion'
                    >
                      Body Lotion
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/body/body-oil'
                    >
                      Body Oil
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/body/body-scrub'
                    >
                      Body Scrub
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/body/body-butter'
                    >
                      Body Butter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/body/body-sets'
                    >
                      Body Sets
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/skincare/hair'
                    >
                      Hair
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/hair/shampoo'
                    >
                      Shampoo
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/hair/conditioner'
                    >
                      Conditioner
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/hair/hair-treatment'
                    >
                      Hair Treatment
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/skincare/hair/hair-oil'
                    >
                      Hair Oil
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
            <Menu render={"Makeup"}>
              <div className='flex'>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/all'
                    >
                      All Makeup
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      Face
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
                <ul className='w-1/6'>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black font-semibold'
                      component={Link}
                      href='/makeup/face'
                    >
                      EYE
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/foundation'
                    >
                      Foundation
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/bb-cc-cream'
                    >
                      BB & CC Cream
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/tinted-moisturizer'
                    >
                      Tinted Moisturizer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/concealer'
                    >
                      Concealer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/face-primer'
                    >
                      Face Primer
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/setting-spray-powder'
                    >
                      Setting Spray & Powder
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/highlighter'
                    >
                      Highlighter
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/contour'
                    >
                      Contour
                    </Anchor>
                  </li>
                  <li>
                    <Anchor
                      underline='hover'
                      className='text-sm text-black'
                      component={Link}
                      href='/makeup/face/color-correct'
                    >
                      Color Correct
                    </Anchor>
                  </li>
                </ul>
              </div>
            </Menu>
          </div>
        </div>
      </div>
      {pathname === "/" && (
        <ScrollArea h={60} className='w-full md:hidden mt-3'>
          <div className='flex container gap-2'>
            {links.map((link) => (
              <Button
                component={Link}
                variant='default'
                key={link.href}
                href={link.href}
                className='w-full overflow-visible'
              >
                {link.label}
              </Button>
            ))}
          </div>
        </ScrollArea>
      )}
    </>
  )
}

export default LowerNavbar

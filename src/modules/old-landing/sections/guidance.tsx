"use client"
import { urlEncode } from "@/libs/url-encode"
import { Card } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { type FC } from "react"

interface GuidanceProps {}

const guidance = [
  {
    title: "Shop By Skin Type",
    items: [
      {
        title: "Oily",
        description: "Products for oily and acne-prone skin",
        link: `/search?attributes={"SKIN_TYPE":["${urlEncode("Oily")}"]}`,
        image: "/guidance/skin-type/oily.jpg",
      },
      {
        title: "Dry",
        description: "Products for dry and dehydrated skin",
        link: `/search?attributes={"SKIN_TYPE":["${urlEncode("Dry")}"]}`,
        image: "/guidance/skin-type/dry.jpg",
      },
      {
        title: "Combination",
        description: "Products for combination skin types",
        link: `/search?attributes={"SKIN_TYPE":["${urlEncode(
          "Combination"
        )}"]}`,
        image: "/guidance/skin-type/combination.jpg",
      },
      {
        title: "Normal",
        description: "Products for balanced skin",
        link: `/search?attributes={"SKIN_TYPE":["${urlEncode("Normal")}"]}`,
        image: "/guidance/skin-type/normal.jpg",
      },
    ],
  },
  {
    title: "Shop By Skin Concern",
    items: [
      {
        title: "Acne",
        description: "Products to treat and prevent breakouts",
        link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
          "Effective Acne Skin Care Products"
        )}"]}`,
        image: "/guidance/skin-concern/acne.jpg",
      },
      {
        title: "Anti-Aging",
        description: "Products to reduce signs of aging",
        link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
          "Best Anti-Aging Products Online"
        )}"]}`,
        image: "/guidance/skin-concern/anti-aging.jpg",
      },
      {
        title: "Dryness",
        description: "Products to restore moisture and hydration",
        link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
          "Hydrating Dry Skin Care Products"
        )}"]}`,
        image: "/guidance/skin-concern/dryness.jpg",
      },
      {
        title: "Oil Control",
        description: "Products to manage excess oil production",
        link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
          "Open Pores / Oil Control Skin Care Products"
        )}"]}`,
        image: "/guidance/skin-concern/oil-control.jpg",
      },
      {
        title: "Pigmentation",
        description: "Products to even skin tone and reduce dark spots",
        link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
          "Pigmentation Skin Care Products"
        )}"]}`,
        image: "/guidance/skin-concern/pigmentation.jpg",
      },
      {
        title: "Sensitive",
        description: "Gentle products for sensitive skin",
        link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
          "Sensitive Skin Products"
        )}"]}`,
        image: "/guidance/skin-concern/sensitive.jpg",
      },
    ],
  },
  {
    title: "Shop By Routine",
    items: [
      {
        title: "Oil Cleansers",
        description: "First step cleansers to remove makeup and sunscreen",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Double Cleansing Products"
        )}"]}`,
        image: "/guidance/routines/oil-cleanser.jpg",
      },
      {
        title: "Water Cleansers",
        description: "Second step cleansers for deep cleaning",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Double Cleansing Products"
        )}"]}`,
        image: "/guidance/routines/water-cleanser.jpg",
      },
      {
        title: "Exfoliators",
        description: "Products to remove dead skin cells",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Chemical & Physical Exfoliator"
        )}"]}`,
        image: "/guidance/routines/exfoliator.jpg",
      },
      {
        title: "Toners",
        description: "Balance and prep skin for next steps",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Facial Mists & Toners"
        )}"]}`,
        image: "/guidance/routines/toner.jpg",
      },
      {
        title: "Essences",
        description: "Lightweight hydrating treatments",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Essence Toner & serum"
        )}"]}`,
        image: "/guidance/routines/essence.jpg",
      },
      {
        title: "Treatments",
        description: "Targeted solutions for skin concerns",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Face Serum & Ampoule"
        )}"]}`,
        image: "/guidance/routines/treatment.jpg",
      },
      {
        title: "Sheet Masks",
        description: "Intensive treatment masks",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Sheet & Wash-Off Face Masks"
        )}"]}`,
        image: "/guidance/routines/sheet-mask.jpg",
      },
      {
        title: "Eye Cream",
        description: "Specialized care for eye area",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Eye Creams & Serums"
        )}"]}`,
        image: "/guidance/routines/eye-cream.jpg",
      },
      {
        title: "Moisturizers",
        description: "Lock in hydration",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Moisturizers & Lotions"
        )}"]}`,
        image: "/guidance/routines/moisturizer.jpg",
      },
      {
        title: "SPF",
        description: "Daily sun protection",
        link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
          "Sunscreen"
        )}"]}`,
        image: "/guidance/routines/spf.jpg",
      },
    ],
  },
]

const Guidance: FC<GuidanceProps> = () => {
  return (
    <div className='container '>
      <h2 className='text-lg font-bold mt-5'>Need the guidance?</h2>

      <div className='flex flex-col gap-5 mt-2'>
        {guidance.map((section) => (
          <div key={section.title}>
            <h3 className='text-xl font-semibold'>{section.title}</h3>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 gap-4 my-3'>
              {section?.items.map((item) => (
                <Card
                  component={Link}
                  href={item.link}
                  key={item.title}
                  className='w-full'
                >
                  <Card.Section>
                    <Image
                      src={item.image}
                      width={300}
                      height={300}
                      className='w-full h-[200px] object-cover rounded-md object-center'
                      alt={item.title}
                      style={{ objectFit: "cover" }}
                    />
                  </Card.Section>
                  <Card.Section>
                    <h4 className='text-sm md:text-base text-gray-700 font-semibold'>
                      {item.title}
                    </h4>
                  </Card.Section>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Guidance

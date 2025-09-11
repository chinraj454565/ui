import OImage from "@/modules/common/components/o-image"
import { BannerEntity } from "@/modules/types/banner"
import { Box } from "@mantine/core"
import Image from "next/image"
import type { FC } from "react"
import { useMemo } from "react"

interface BannerProps {
  attributes?: string | null | undefined
  brands?: string | null | undefined
  categories?: string | null | undefined
  tag?: string | null | undefined
}

const banners = [
  {
    entity: BannerEntity.ATTRIBUTE,
    attribute: "SK_CON",
    attributeValue: "Double Cleansing Products",
    image: "/banner-1.png",
  },
  {
    entity: BannerEntity.ATTRIBUTE,
    attribute: "SK_CON",
    attributeValue: "Exfoliators",
    image: "/banner-4.png",
  },
  {
    entity: BannerEntity.BRAND,
    brandHandle: "jumiso",
    image: "/banner-3.png",
  },
  {
    entity: BannerEntity.CATEGORY,
    categoryHandle: "skincare",
    image: "/banner-4.png",
  },
]

const Banner: FC<BannerProps> = ({ attributes, brands, categories }) => {
  const selectedBanner = useMemo(() => {
    // Check attributes first
    if (attributes) {
      try {
        const parsedAttributes = JSON.parse(attributes)
        for (const [key, values] of Object.entries(parsedAttributes)) {
          const matchingBanner = banners.find(
            (banner) =>
              banner.entity === BannerEntity.ATTRIBUTE &&
              banner.attribute === key &&
              banner.attributeValue === (values as string[])[0]
          )
          if (matchingBanner) return matchingBanner
        }
      } catch (e) {
        console.error("Error parsing attributes:", e)
      }
    }

    // Check brands
    const brandsValue = brands as string | null | undefined
    if (brandsValue) {
      const brandsList = brandsValue.split(",")
      const matchingBrandBanner = banners.find(
        (banner) =>
          banner.entity === BannerEntity.BRAND &&
          brandsList.includes(banner.brandHandle || "")
      )
      if (matchingBrandBanner) return matchingBrandBanner
    }

    // Check categories
    const categoriesValue = categories as string | null | undefined
    if (categoriesValue) {
      const categoriesList = categoriesValue.split(",")
      const matchingCategoryBanner = banners.find(
        (banner) =>
          banner.entity === BannerEntity.CATEGORY &&
          categoriesList.includes(banner.categoryHandle || "")
      )
      if (matchingCategoryBanner) return matchingCategoryBanner
    }

    // Check tags

    // Default to first banner if no matches
    return null
  }, [attributes, brands, categories])

  if (!selectedBanner) return null

  return (
    <Box>
      <OImage
        src={selectedBanner.image}
        alt={"Featured Banner"}
        width={1000}
        height={1000}
      />
    </Box>
  )
}

export default Banner

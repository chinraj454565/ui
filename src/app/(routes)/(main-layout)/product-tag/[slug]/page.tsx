import { getBanner } from "@/modules/banners/queries/get-banner"
import ProductTagTemplate from "@/modules/product-tag/templates"
import { BannerEntity } from "@/modules/types/banner"
import { kyApi } from "@/api/ky-api"
import { createMetadata } from "@/modules/seo/metadata"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import type { FC } from "react"

interface ProductTagPageProps {
  params: Promise<{
    slug: string
  }>
}

export const generateMetadata = async ({
  params,
}: ProductTagPageProps): Promise<Metadata> => {
  const { slug } = await params

  try {
    // Try to fetch tag details for better metadata
    const tagResponse = await kyApi.tag.findBySlug(slug)
    const tag = tagResponse?.data

    const title =
      tag?.title ||
      slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())

    return createMetadata({
      title: `${title} - Products`,
      description: tag?.description || `Browse products tagged with ${title}`,
    })
  } catch (error) {
    const title = slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase())
    return createMetadata({
      title: `${title} - Products`,
      description: `Browse products tagged with ${title}`,
    })
  }
}

const ProductTagPage: FC<ProductTagPageProps> = async ({ params }) => {
  const { slug } = await params

  console.log("Tag Slug", slug)

  try {
    // Fetch tag and banner data
    // const [tagResponse, bannerResponse] = await Promise.allSettled([
    //   kyApi.tag.findBySlug(slug),
    //   getBanner(BannerEntity.TAG, slug),
    // ])
    const tagResponse = await kyApi.tag.findBySlug(slug)
    const tag = tagResponse?.data

    console.log(tag, tag?.banners?.[0])

    if (!tag) {
      return notFound()
    }

    return (
      <>
        {/* {banner && <TagBanner banner={banner} />} */}
        <ProductTagTemplate
          tagSlug={slug}
          tag={tag}
          banner={tag?.banners?.[0] || undefined}
        />
      </>
    )
  } catch (error) {
    console.error("Error fetching tag data:", error)
    return notFound()
  }
}

export default ProductTagPage

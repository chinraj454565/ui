import { kyApi } from "@/api/ky-api"
import ProductTemplate from "@/modules/product/templates"
import { IProduct } from "@/modules/types/product"
import { notFound } from "next/navigation"
import Script from "next/script"
import type { FC } from "react"
import { Product, WithContext } from "schema-dts"

interface ProductPageProps {
  params: {
    handler: string
  }
}

export const generateMetadata = async ({ params }: ProductPageProps) => {
  const { handler } = params
  const product = await kyApi.product.one(handler)

  return {
    title: product?.data?.title,
    description: product?.data?.description,
  }
}

const ProductPage: FC<ProductPageProps> = async ({ params }) => {
  const { handler } = params
  const product = await kyApi.product.one(handler)

  if (!product?.data) {
    return notFound()
  }

  console.log(product?.data)

  const jsonLd: WithContext<Product> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product?.data?.title,
    description: product?.data?.description as string,
    image:
      product?.data?.productThumbnail?.url ||
      product?.data?.productImages?.[0]?.image.url,
    brand: product?.data?.brand?.title,
    category: product?.data?.productCategory?.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingCount: product?.data?.reviews?.length || 0,
      ratingValue: product?.data?.averageRating || 0,
    },
    offers: {
      "@type": "Offer",
      price: product?.data?.variants?.[0]?.currentPrice,
      priceCurrency: "INR",
    },
    review: product?.data?.reviews?.map((review) => ({
      "@type": "Review",
      datePublished: review.createdAt.toISOString(),
      author: review.firstName + " " + review.lastName,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
      },
      reviewBody: review.comment,
    })),
  }

  return (
    <div className=' mb-10'>
      <ProductTemplate handler={handler} product={product?.data as IProduct} />

      <Script
        id='product-json-ld'
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  )
}

export default ProductPage

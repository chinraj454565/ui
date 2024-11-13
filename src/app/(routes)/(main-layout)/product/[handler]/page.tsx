import { kyApi } from "@/api/ky-api"
import ProductTemplate from "@/modules/product/templates"
import { IProduct } from "@/modules/types/product"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import Script from "next/script"
import type { FC } from "react"
import { BreadcrumbList, Product, WithContext } from "schema-dts"

interface ProductPageProps {
  params: {
    handler: string
  }
}

// export const generateStaticParams = async () => {
//   const products = await kyApi.product.all()
//   return products?.data?.map((product) => ({ handler: product.handle })) || []
// }

export const generateMetadata = async ({
  params,
}: ProductPageProps): Promise<Metadata> => {
  const { handler } = params
  const product = await kyApi.product.one(handler)

  return {
    title: product?.data?.metaTitle || product?.data?.title,
    description: product?.data?.metaDescription || product?.data?.description,
  }
}

const ProductPage: FC<ProductPageProps> = async ({ params }) => {
  const { handler } = params
  const product = await kyApi.product.one(handler)

  if (!product?.data) {
    return notFound()
  }

  console.log(product?.data)

  const productJsonLd: WithContext<Product> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product?.data?.title,
    description: product?.data?.description as string,
    image:
      process.env.NEXT_PUBLIC_ASSETS_URL +
      (product?.data?.thumbnail || product?.data?.images?.[0]),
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
      datePublished: new Date(review.createdAt).toISOString(),
      author: review.firstName + " " + review.lastName,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
      },
      reviewBody: review.comment,
    })),
  }

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: product?.data?.breadCrumbs?.map((breadcrumb, index) => ({
      "@type": "ListItem",
      "@id":
        process.env.NEXT_PUBLIC_BASE_URL +
        "/product-category/" +
        breadcrumb.handle,
      position: index + 1,
      name: breadcrumb.label,
      item:
        process.env.NEXT_PUBLIC_BASE_URL +
        "/product-category/" +
        breadcrumb.handle,
    })),
  }

  return (
    <div className=' mb-10'>
      <ProductTemplate handler={handler} product={product?.data as IProduct} />

      <Script
        id='product-json-ld'
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Script
        id='breadcrumb-json-ld'
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  )
}

export default ProductPage

import { kyApi } from "@/api/ky-api"
import ProductTemplate from "@/modules/product/templates"
import { IProduct } from "@/modules/types/product"
import { notFound } from "next/navigation"
import type { FC } from "react"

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

  return (
    <div className=' mb-10'>
      <ProductTemplate handler={handler} product={product?.data as IProduct} />
    </div>
  )
}

export default ProductPage

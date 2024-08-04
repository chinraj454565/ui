import { getProductByHandle } from "@/libs/data"
import ProductTemplate from "@/modules/product/templates"
import { notFound } from "next/navigation"
import type { FC } from "react"

interface ProductPageProps {
  params: {
    handler: string
  }
}

const ProductPage: FC<ProductPageProps> = async ({ params }) => {
  const { handler } = params
  const product = await getProductByHandle(handler)

  if (!product) {
    return notFound()
  }

  console.log(handler, product)

  return (
    <div className='container my-10'>
      <ProductTemplate product={product} />
    </div>
  )
}

export default ProductPage

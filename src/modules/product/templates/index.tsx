"use client"
import { Divider } from "@mantine/core"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import type { FC } from "react"
import CompareProduct from "../components/compare-product"
import ProductDescription from "../components/product-description"
import ProductDetail from "../components/product-detail"
import ProductImages from "../components/product-images"
import Questions from "../components/questions"
import Reallife from "../components/reallife"
import Reviews from "../components/reviews"
import SimilarProducts from "../components/similar-products"
import ProductProvider from "../provider/product-provider"

interface ProductTemplateProps {
  product: PricedProduct
}

const ProductTemplate: FC<ProductTemplateProps> = ({ product }) => {
  return (
    <ProductProvider product={product}>
      <div className='grid lg:grid-cols-2 gap-4 grid-cols-1'>
        <ProductImages />
        <ProductDetail />
      </div>
      <ProductDescription />
      <CompareProduct />
      <SimilarProducts />
      <Divider className='my-4' />
      <Questions />
      <Divider className='my-4' />
      <Reviews />
      <Divider className='my-4 mb-8' />
      <Reallife />
    </ProductProvider>
  )
}

export default ProductTemplate

"use client"
import { Divider } from "@mantine/core"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import type { FC } from "react"
import CompareProduct from "../components/compare-product"
import ProductDescription from "../components/product-description"
import ProductDetail from "../components/product-detail"
import ProductImages from "../components/product-images"
import ProductProvider from "../provider/product-provider"
import AboutBrand from "../sections/about-brand"
import Questions from "../sections/questions"
import Reallife from "../sections/reallife"
import RelatedContent from "../sections/related-content"
import Reviews from "../sections/reviews"
import SimilarProducts from "../sections/similar-products"

interface ProductTemplateProps {
  product: PricedProduct
}

const ProductTemplate: FC<ProductTemplateProps> = ({ product }) => {
  return (
    <ProductProvider product={product}>
      <div className='grid lg:grid-cols-2 container px-0 md:px-4 gap-4 grid-cols-1'>
        <ProductImages />
        <ProductDetail />
      </div>
      <div className='container'>
        <ProductDescription />
        <CompareProduct />
        <SimilarProducts />
        <Divider className='my-4' />
        <Questions />
        <Divider className='my-4' />
        <Reviews />
        <Divider className='my-4 mb-8' />
        <Reallife />
        <Divider className='mt-10' />
        <AboutBrand />
        <RelatedContent />
      </div>
    </ProductProvider>
  )
}

export default ProductTemplate

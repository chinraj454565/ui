"use client"
import { IProduct } from "@/modules/types/product"
import { Divider } from "@mantine/core"
import { type FC } from "react"
import ProductDescription from "../components/product-description"
import ProductDetail from "../components/product-detail"
import ProductImages from "../components/product-images"
import ProductProvider, {
  useProduct as useProductContext,
} from "../provider/product-provider"
import AboutBrand from "../sections/about-brand"
import RelatedContent from "../sections/related-content"
import Reviews from "../sections/reviews"
import SimilarProducts from "../sections/similar-products"
interface ProductTemplateProps {
  handler: string
  product: IProduct
}

const ProductTemplate: FC<ProductTemplateProps> = ({ handler, product }) => {
  const { currentVariant, setCurrentVariant } = useProductContext()
  console.log(product, currentVariant)

  return (
    <ProductProvider product={product} variant={product?.variants[0]}>
      <div className='grid lg:grid-cols-2 container px-0 md:px-4 gap-4 grid-cols-1'>
        <ProductImages />
        <ProductDetail />
      </div>
      <div className='container'>
        <ProductDescription />
        {/* <CompareProduct /> */}
        <SimilarProducts />
        <Divider className='my-4' />
        {/* <Questions /> */}
        {/* <Divider className='my-4' /> */}
        <Reviews handler={handler} />
        <Divider className='my-4 mb-8' />
        {/* <Reallife /> */}
        {/* <Divider className='mt-10' /> */}
        <AboutBrand handle={handler} />
        <RelatedContent />
      </div>
    </ProductProvider>
  )
}

export default ProductTemplate

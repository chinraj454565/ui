"use client"
import { cn } from "@/libs/cn"
import { IProduct } from "@/modules/types/product"
import { Anchor, Breadcrumbs, Divider } from "@mantine/core"
import Link from "next/link"
import { useMemo, type FC } from "react"
import { LuChevronRight } from "react-icons/lu"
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

  const breadCrumbsItems = useMemo(() => {
    const items: { label: string; href: string; disabled?: boolean }[] = []

    if (product?.breadCrumbs) {
      product.breadCrumbs.forEach((breadcrumb) => {
        items.push({
          label: breadcrumb.label,
          href: `/product-category/${breadcrumb.handle}`,
        })
      })
    }

    items.push({
      label: product?.title,
      href: `/product/${product?.handle}`,
      disabled: true,
    })

    return items.map((item) => (
      <Anchor
        component={Link}
        key={item.label}
        href={item.disabled ? "#" : item.href}
        className={cn(
          "text-xs max-w-[120px] truncate inline-block align-bottom",
          "hover:max-w-[1000px] hover:whitespace-normal hover:overflow-visible hover:text-clip",
          {
            "text-gray-500 hover:no-underline": item.disabled,
          }
        )}
      >
        {item.label}
      </Anchor>
    ))
  }, [product?.breadCrumbs, product?.title, product?.handle])

  return (
    <ProductProvider product={product} variant={product?.variants[0]}>
      <div className='container my-5   '>
        <Breadcrumbs
          separator={<LuChevronRight size={16} />}
          classNames={{
            root: "flex-nowrap  whitespace-nowrap",
            separator: "flex-shrink-0 text-gray-400",
          }}
        >
          {breadCrumbsItems}
        </Breadcrumbs>
      </div>
      <div className='grid lg:grid-cols-2 container px-0 md:px-4 gap-4 grid-cols-1'>
        <ProductImages />
        <ProductDetail />
      </div>
      <div className='container'>
        <ProductDescription />
        {/* <CompareProduct /> */}
        <SimilarProducts brand={product?.brand?.handle} />
        <Divider className='my-4' id='related' />
        {/* <Questions /> */}
        <RelatedContent />
        <Divider className='my-4' />
        <Reviews handler={handler} />
        <Divider className='my-4 mb-8' />
        {/* <Reallife /> */}
        {/* <Divider className='mt-10' /> */}
        {product?.brand && <AboutBrand handle={handler} />}
      </div>
    </ProductProvider>
  )
}

export default ProductTemplate

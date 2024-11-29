import { Anchor } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { useProduct } from "../provider/product-provider"

interface RelatedContentProps {}

const RelatedContent: FC<RelatedContentProps> = () => {
  const { product, currentVariant } = useProduct()

  return (
    <div className='py-8 border-b'>
      <div className='flex flex-wrap gap-1'>
        {product?.productCategory && product?.productCategory?.name && (
          <>
            <p className='text-sm font-semibold'>Category: </p>
            <Anchor
              component={Link}
              className='text-sm'
              href={`/product-category/${product?.productCategory?.handle}`}
            >
              {product?.productCategory?.name}
            </Anchor>
          </>
        )}
        {/* {product?.product.} */}
        {/* {relatedItems.map((item, index) => (
          <Link
            className='text-xs self-end hover:underline'
            key={index}
            href={`/search?q=${encodeURIComponent(item)}`}
          >
            {item}
            {","}
          </Link>
        ))} */}
      </div>
      <div className='flex flex-wrap gap-1'>
        {product?.tags && product?.tags?.length > 0 && (
          <>
            <p className='text-sm font-semibold'>Tags: </p>

            {product?.tags?.map((tag, index) => (
              <Anchor
                key={`tags--${index}`}
                component={Link}
                className='text-sm'
                href={`/search?q=${encodeURIComponent(tag)}`}
              >
                {tag}
                {index < (product?.tags?.length ?? 0) - 1 && ","}
              </Anchor>
            ))}
          </>
        )}

        {currentVariant?.sku && (
          <>
            <p className='text-sm font-semibold'>
              SKU: <strong>{currentVariant?.sku}</strong>{" "}
            </p>
          </>
        )}
        {/* {product?.product.} */}
        {/* {relatedItems.map((item, index) => (
          <Link
            className='text-xs self-end hover:underline'
            key={index}
            href={`/search?q=${encodeURIComponent(item)}`}
          >
            {item}
            {","}
          </Link>
        ))} */}
      </div>
    </div>
  )
}

export default RelatedContent

import { Anchor } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { useProduct } from "../provider/product-provider"

interface RelatedContentProps {}

const RelatedContent: FC<RelatedContentProps> = () => {
  const product = useProduct()

  return (
    <div className='py-8 border-b'>
      <div className='flex flex-wrap gap-1'>
        {product?.product?.productCategory && (
          <>
            <p className='text-sm font-semibold'>Category: </p>
            <Anchor
              component={Link}
              className='text-sm'
              href={`/product-category/${product?.product?.productCategory?.handle}`}
            >
              {product?.product?.productCategory?.name}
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
        {product?.product?.tags && (
          <>
            <p className='text-sm font-semibold'>Tags: </p>
            <Anchor
              component={Link}
              className='text-sm'
              href={`/product-category/${product?.product?.productCategory?.handle}`}
            >
              {product?.product?.tags?.join(", ")}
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
    </div>
  )
}

export default RelatedContent

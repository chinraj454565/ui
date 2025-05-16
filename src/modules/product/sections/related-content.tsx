import { urlEncode } from "@/libs/url-encode"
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
        {/* {product?.productCategory && product?.productCategory?.name && (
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
        )} */}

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
        {product?.productValuesForAttribute &&
          product?.productValuesForAttribute.length > 0 && (
            <div className='w-full flex flex-wrap gap-1'>
              <p className='text-sm font-semibold'>Categories:</p>
              {product?.productValuesForAttribute?.map((item, index) => (
                <Anchor
                  key={item.productAttribute.id}
                  component={Link}
                  className='text-sm'
                  href={`/search?attributes={"${
                    item.productAttribute.code
                  }":["${urlEncode(item.productAttributeValue.value)}"]}`}
                >
                  {item.productAttributeValue.value}
                  {index < product?.productValuesForAttribute.length - 1 && ","}
                </Anchor>
              ))}
            </div>
          )}
        {product?.tags && product?.tags.length > 0 && (
          <div className='w-full flex flex-wrap gap-1'>
            <p className='text-sm font-semibold'>Tags:</p>
            {product.tags.map((tag, index) => (
              <Anchor
                key={`tags--${index}`}
                component={Link}
                className='text-sm'
                href={`/search?q=${encodeURIComponent(tag)}`}
              >
                {tag}
                {index < product.tags.length - 1 && ","}
              </Anchor>
            ))}
          </div>
        )}

        {currentVariant?.sku && (
          <div className='w-full'>
            <p className='text-sm font-semibold'>
              SKU: <strong>{currentVariant.sku}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RelatedContent

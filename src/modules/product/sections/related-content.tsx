import { urlEncode } from "@/libs/url-encode"
import { Anchor } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { useProduct } from "../provider/product-provider"

interface RelatedContentProps {}

const RelatedContent: FC<RelatedContentProps> = () => {
  const { product, currentVariant } = useProduct()

  return (
    <div className='py-8 pb-4'>
      <div className='flex flex-wrap gap-1'>
        {product?.productValuesForAttribute &&
          product?.productValuesForAttribute.length > 0 && (
            <div className='w-full flex flex-wrap gap-1'>
              <p className='text-sm font-semibold'>Categories:</p>
              {product?.productValuesForAttribute?.map((item, index) => (
                <Anchor
                  key={`attr-${item.productAttribute.id}-${index}`}
                  component={Link}
                  className='text-sm'
                  href={`/search?attributes={"${
                    item.productAttribute.code
                  }":["${urlEncode(item?.productAttributeValue?.value)}"]}`}
                >
                  {item?.productAttributeValue?.value}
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
                href={`/product-tag/${tag.tag.slug}`}
              >
                {tag.tag.title}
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

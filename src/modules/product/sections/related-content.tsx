import type { FC } from "react"
import { useProduct } from "../provider/product-provider"

interface RelatedContentProps {}

const RelatedContent: FC<RelatedContentProps> = () => {
  const product = useProduct()

  return (
    <div className='py-8 border-b'>
      <div className='flex flex-wrap gap-1'>
        <p className='text-sm font-semibold'>Attributes Content:</p>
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

import Link from "next/link"
import type { FC } from "react"

interface RelatedContentProps {}

const RelatedContent: FC<RelatedContentProps> = () => {
  const relatedItems = [
    "hair dryer for fine hair",
    "hair products for coarse hair",
    "hair repair and growth shampoo",
    "protective hair products",
    "hair oils for frizzy hair",
    "heat protectants for curly hair",
    "dry shampoos for curly hair",
    "hair dryer for thick hair",
    "hair products for thick hair",
    "hair dryers for frizzy hair",
  ]

  return (
    <div className='py-8 border-b'>
      <div className='flex flex-wrap gap-1'>
        <p className='text-sm font-semibold'>Related Content:</p>
        {relatedItems.map((item, index) => (
          <Link
            className='text-xs self-end hover:underline'
            key={index}
            href={`/search?q=${encodeURIComponent(item)}`}
          >
            {item}
            {","}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default RelatedContent

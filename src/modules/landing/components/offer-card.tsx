import Link from "next/link"
import { FC, useState } from "react"
import { LuHeart, LuStar } from "react-icons/lu"
import { OfferProduct } from "../data/offers"

interface OfferCardProps extends OfferProduct {}

const OfferCard: FC<OfferCardProps> = ({
  name,
  brand,
  originalPrice,
  discountedPrice,
  discountPercentage,
  volume,
  rating,
  url,
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
  }

  const handleAddToBag = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Add to bag logic here
    console.log(`Added ${name} to bag`)
  }

  return (
    <div className='w-full bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow max-w-sm mx-auto'>
      {/* Product Image Section */}
      <div className='relative'>
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className='absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-md z-10'>
            Save {discountPercentage}%!
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className='absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow z-10'
        >
          <LuHeart
            className={`w-4 h-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"
            }`}
          />
        </button>

        {/* Product Image */}
        <Link href={url}>
          <div className='aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center'>
            <div className='w-24 h-24 bg-gradient-to-br from-pink-200 to-purple-300 rounded-lg flex items-center justify-center'>
              <span className='text-gray-600 text-xs font-medium text-center px-2'>
                {brand}
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Product Info Section */}
      <div className='p-3 sm:p-4'>
        <Link href={url}>
          <h3 className='font-medium text-sm sm:text-base text-gray-800 mb-1 line-clamp-2 hover:text-gray-600'>
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className='flex items-center gap-1 mb-2'>
          {[1, 2, 3, 4, 5].map((star) => (
            <LuStar
              key={star}
              className={`w-3 h-3 ${
                star <= Math.floor(rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className='text-xs text-gray-500 ml-1'>({rating})</span>
        </div>

        {/* Volume */}
        <div className='flex items-center gap-2 mb-2'>
          <span className='text-xs text-gray-500'>{volume}</span>
          <span className='text-xs text-gray-300'>|</span>
          <span className='text-xs text-gray-500'>
            ₹{originalPrice.toLocaleString()}
          </span>
        </div>

        {/* Price */}
        <div className='flex items-center gap-2 mb-3'>
          <span className='font-bold text-lg text-gray-800'>
            Rs. {discountedPrice.toLocaleString()}
          </span>
          {originalPrice !== discountedPrice && (
            <span className='text-sm text-gray-500 line-through'>
              Rs. {originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to Bag Button */}
        <button
          onClick={handleAddToBag}
          className='w-full bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded-md hover:bg-gray-700 transition-colors'
        >
          Add to Bag
        </button>
      </div>
    </div>
  )
}

export default OfferCard

import type { FC } from "react"
import ShareButton from "../components/share-button"
import SortDropdown from "../components/sort-dropdown"
import WishlistProduct from "../components/wishlist-product"

interface WistlistTemplateProps {}

const WistlistTemplate: FC<WistlistTemplateProps> = () => {
  return (
    <div className='container'>
      <div className='flex items-center border-b pb-3 justify-between'>
        <ShareButton />
        <SortDropdown />
      </div>
      <div className='py-5 flex gap-5 flex-col divide-y'>
        <WishlistProduct />
        <WishlistProduct />
        <WishlistProduct />
      </div>
    </div>
  )
}

export default WistlistTemplate

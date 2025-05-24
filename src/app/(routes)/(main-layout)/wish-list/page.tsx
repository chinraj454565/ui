import WishlistTemplate from "@/modules/wish-list/templates"
import type { FC } from "react"
// import { Metadata } from "next"
// export const metadata: Metadata = {
//   title: "Wish list",
// }


interface WishListPageProps {}

const WishListPage: FC<WishListPageProps> = () => {
  return (
    <div className='divide-y-8'>
      <div className='pb-5'>
        <div className='container'>
          <h1 className='md:text-2xl text-lg font-bold'>Wishlist</h1>
          {/* <div className='bg-blue-100 border inline-block mt-1 px-5 rounded py-3 text-sm border-blue-500 text-black'>
            Looking for your Favorite Brands?
            <Link href='/' className='ml-2 underline text-blue-500'>
              Go to Beauty Prefences
            </Link>
          </div> */}
        </div>
      </div>
      <div className=' py-10'>
        <WishlistTemplate />
      </div>
    </div>
  )
}

export default WishListPage

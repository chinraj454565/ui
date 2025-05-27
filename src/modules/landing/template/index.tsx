import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import ChooseProduct from "@/modules/landing/sections/choose-product"
import NewArrivals from "@/modules/landing/sections/new-arrivals"
import ProductsCarousel from "@/modules/landing/sections/products-carousel"
import { WordpressPost } from "@/modules/types/posts"
import { Divider } from "@mantine/core"
import BestSellers from "../sections/best-sellers"
import Blogs from "../sections/blogs"
import Brands from "../sections/brands"
import EssentialsCarousel from "../sections/essentials-carousel"
import Guidance from "../sections/guidance"
import HotDeals from "../sections/hot-deals"
import OffersCarousel from "../sections/offers-carousel"

export default async function LandingTemplate({
  posts,
}: {
  posts: WordpressPost[]
}) {
  const landingSliderClient = new LandingSliderClient()
  const { data: sliders } = await landingSliderClient.all()

  console.log(sliders)

  return (
    <div>
      <ProductsCarousel sliders={sliders || []} />
      <div className='bg-[#FBF3EA] pb-10'>
        <ChooseProduct />
        <div className='container my-8'>
          <Divider />
        </div>
        <NewArrivals />
      </div>

      <div className='container my-8'>
        <Divider />
      </div>
      <OffersCarousel />
      <div className='container my-8'>
        <Divider />
      </div>
      <EssentialsCarousel />

      <div className='bg-[#FBF3EA] py-8 my-5'>
        <BestSellers />
      </div>
      <Brands />

      <div className='bg-[#FBF3EA] py-8 my-5'>
        <HotDeals />
      </div>

      <Guidance />
      {posts && posts.length > 0 && (
        <>
          <div className='container my-8'>
            <Divider />
          </div>
          <Blogs posts={posts} />
        </>
      )}

      {/* <TrendingPicks />

      <div className='container my-8'>
        <Divider />
      </div>
      <Categories />
      <div className='container my-8'>
        <Divider />
      </div>
      <Guidence />
      <div className='container my-8'>
        <Divider />
      </div>
      <MarketingOne />
      <div className='container my-8'>
        <Divider />
      </div> */}
    </div>
  )
}

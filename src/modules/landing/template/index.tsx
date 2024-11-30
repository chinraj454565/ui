import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import ChooseProduct from "@/modules/landing/sections/choose-product"
import NewArrivals from "@/modules/landing/sections/new-arrivals"
import ProductsCarousel from "@/modules/landing/sections/products-carousel"
import { Divider } from "@mantine/core"
import BestSellers from "../sections/best-sellers"
import Blogs from "../sections/blogs"
import Brands from "../sections/brands"
import EssentialsCarousel from "../sections/essentials-carousel"
import Guidance from "../sections/guidance"
import HotDeals from "../sections/hot-deals"
import OffersCarousel from "../sections/offers-carousel"

export default async function LandingTemplate() {
  const landingSliderClient = new LandingSliderClient()
  const { data: sliders } = await landingSliderClient.all()

  console.log(sliders)

  return (
    <div>
      <ProductsCarousel sliders={sliders || []} />
      <ChooseProduct />
      <NewArrivals />

      <div className='container hidden lg:block my-8'>
        <Divider />
      </div>
      <OffersCarousel />
      <div className='container my-8'>
        <Divider />
      </div>
      <EssentialsCarousel />
      <div className='container hidden lg:block my-8'>
        <Divider />
      </div>
      <BestSellers />
      <div className='container hidden lg:block my-8'>
        <Divider />
      </div>
      <Brands />
      <div className='container hidden lg:block my-8'>
        <Divider />
      </div>
      <HotDeals />

      <div className='container my-8'>
        <Divider />
      </div>
      <Guidance />
      <div className='container my-8'>
        <Divider />
      </div>
      <Blogs />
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

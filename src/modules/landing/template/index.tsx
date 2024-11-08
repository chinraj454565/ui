import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import Categories from "@/modules/landing/sections/categories"
import ChooseProduct from "@/modules/landing/sections/choose-product"
import Guidence from "@/modules/landing/sections/guidence"
import MarketingOne from "@/modules/landing/sections/marketing-one"
import NewArrivals from "@/modules/landing/sections/new-arrivals"
import Offers from "@/modules/landing/sections/offers"
import ProductsCarousel from "@/modules/landing/sections/products-carousel"
import TrendingPicks from "@/modules/landing/sections/trending-picks"
import { Divider } from "@mantine/core"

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
      <MarketingOne />

      <div className='container my-8'>
        <Divider />
      </div>
      <TrendingPicks />
      <div className='container my-8'>
        <Divider />
      </div>
      <Offers />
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
      </div>
    </div>
  )
}

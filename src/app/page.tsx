import ChooseProduct from "@/components/sections/choose-product"
import MarketingOne from "@/components/sections/marketing-one"
import NewArrivals from "@/components/sections/new-arrivals"
import Offers from "@/components/sections/offers"
import ProductsCarousel from "@/components/sections/products-carousel"
import TrendingPicks from "@/components/sections/trending-picks"
import { Divider } from "@mantine/core"

export default function Home() {
  return (
    <div>
      <ProductsCarousel />
      <ChooseProduct />
      <NewArrivals />
      <div className='container hidden lg:block my-5'>
        <Divider />
      </div>
      <MarketingOne />

      <div className='container my-5'>
        <Divider />
      </div>
      <TrendingPicks />
      <div className='container my-5'>
        <Divider />
      </div>
      <Offers />
      <div className='container my-5'>
        <Divider />
      </div>
      <MarketingOne />
      <div className='container my-5'>
        <Divider />
      </div>
    </div>
  )
}

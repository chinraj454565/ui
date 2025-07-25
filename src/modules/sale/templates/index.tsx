import { FC } from "react"
import SaleBanner from "../sections/banner"
import OffersSection from "../sections/top-picks"
import ShopByDiscountSection from "../sections/shop-by-discount"
import SaleBannerSection from "../sections/sale-banner"
import LimitedTimeDealsSection from "../sections/limited-time-deals"
import ShopByCategory from "../sections/shop-by-category"
import LimitedTimeDeals2Section from "../sections/horizontal-limited-time-deals"

interface SaleTemplateProps {}

const SaleTemplate: FC<SaleTemplateProps> = async () => {
  return (
    <div className=''>
      <SaleBanner />
      <OffersSection />
      <ShopByDiscountSection />
      <SaleBannerSection />
      <LimitedTimeDealsSection />
      <ShopByCategory />
      <LimitedTimeDeals2Section />
    </div>
  )
}
export default SaleTemplate

import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import { WordpressPost } from "@/modules/types/posts"
import Carousel from "../components/carousel"
import BestSellerProductsSection from "../sections/best-seller-products"
import CouponSlider from "../sections/coupon-slider"
import IngredientSection from "../sections/ingredient-section"
import LoginSection from "../sections/login"
import MustHaveSection from "../sections/must-have-section"
import OfferSlider from "../sections/offer-slider"
import OffersSection from "../sections/offers"
import ShopByCategorySection from "../sections/shop-by-category"
import ShopByConcernSection from "../sections/shop-by-concern"

export default async function ModernLandingTemplate({
  posts,
}: {
  posts: WordpressPost[]
}) {
  const landingSliderClient = new LandingSliderClient()
  const { data: sliders } = await landingSliderClient.all()
  return (
    <div>
      <Carousel sliders={sliders || []} />
      <ShopByCategorySection />
      <OffersSection />
      <CouponSlider />
      <LoginSection />
      <ShopByConcernSection />
      <OfferSlider />
      <BestSellerProductsSection />
      <IngredientSection />
      <MustHaveSection />
    </div>
  )
}

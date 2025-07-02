import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import { WordpressPost } from "@/modules/types/posts"
import Carousel from "../components/carousel"
import BestReviewedProduct from "../sections/best-reviewed-product"
import BestSellerProductsSection from "../sections/best-seller-products"
import BrandsSection from "../sections/brands-section"
import CouponSlider from "../sections/coupon-slider"
import FeaturesSection from "../sections/features-section"
import IngredientSection from "../sections/ingredient-section"
import LoginSection from "../sections/login"
import MustHaveSection from "../sections/must-have-section"
import Offer2Slider from "../sections/offer-2-slider"
import OfferSlider from "../sections/offer-slider"
import OffersSection from "../sections/offers"
import ShopByCategorySection from "../sections/shop-by-category"
import ShopByConcernSection from "../sections/shop-by-concern"
import ConsultSection from "../sections/consult-section"
import BlogsSection from "../sections/blogs-section"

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
      <BrandsSection />
      <Offer2Slider />
      <BestReviewedProduct />
      <ConsultSection />
      <BlogsSection posts={posts} />
      <FeaturesSection />
    </div>
  )
}

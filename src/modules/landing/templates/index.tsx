import { WordpressPost } from "@/modules/types/posts"
import dynamic from "next/dynamic"
import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"

// Eager load above-the-fold components
import Carousel from "../components/carousel"
import ShopByCategorySection from "../sections/shop-by-category"
import OffersSection from "../sections/offers"
const CarouselWrapper = dynamic(() => import("../components/carousel-wrapper"), {
  ssr: false,
})
// Lazy load heavier sections
const CouponSlider = dynamic(() => import("../sections/coupon-slider"))
const LoginSection = dynamic(() => import("../sections/login"))
const ShopByConcernSection = dynamic(
  () => import("../sections/shop-by-concern")
)
const OfferSlider = dynamic(() => import("../sections/offer-slider"))
const BestSellerProductsSection = dynamic(
  () => import("../sections/best-seller-products")
)
const IngredientSection = dynamic(
  () => import("../sections/ingredient-section")
)
const MustHaveSection = dynamic(() => import("../sections/must-have-section"))
const BrandsSection = dynamic(() => import("../sections/brands-section"))
const Offer2Slider = dynamic(() => import("../sections/offer-2-slider"))
const BestReviewedProduct = dynamic(
  () => import("../sections/best-reviewed-product")
)
const ConsultSection = dynamic(() => import("../sections/consult-section"))
const BlogsSection = dynamic(() => import("../sections/blogs-section"))

export default async function ModernLandingTemplate({
  posts,
}: {
  posts: WordpressPost[]
}) {
  const landingSliderClient = new LandingSliderClient()
const { data: sliders = [] } = await landingSliderClient.all()


  return (
    <div>
      <CarouselWrapper sliders={sliders || []} />
      <ShopByCategorySection />
      <OffersSection />

      {/* Lazy loaded components below */}
      <CouponSlider />
      <LoginSection />
      <ShopByConcernSection />
      <OfferSlider />
      <BestSellerProductsSection />
      {/* <IngredientSection /> */}
      <MustHaveSection />
      <BrandsSection />
      <Offer2Slider />
      <BestReviewedProduct />
      <ConsultSection />
      <BlogsSection posts={posts} />
    </div>
  )
}

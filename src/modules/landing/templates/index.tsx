import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import { WordpressPost } from "@/modules/types/posts"
import Carousel from "../components/carousel"
import OffersSection from "../sections/offers"
import ShopByCategorySection from "../sections/shop-by-category"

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
    </div>
  )
}

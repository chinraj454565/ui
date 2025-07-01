import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import { WordpressPost } from "@/modules/types/posts"

export default async function ModernLandingTemplate({
  posts,
}: {
  posts: WordpressPost[]
}) {
  const landingSliderClient = new LandingSliderClient()
  const { data: sliders } = await landingSliderClient.all()
  return <div>
    <
  </div>
}

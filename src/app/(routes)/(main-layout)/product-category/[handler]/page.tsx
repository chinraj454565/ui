import { getBanner } from "@/modules/banners/queries/get-banner"
import CategoryTemplate from "@/modules/categories/templates/single"
import { BannerEntity } from "@/modules/types/banner"
import type { FC } from "react"

interface PageProps {
  params: {
    handler: string
  }
}

const Page: FC<PageProps> = async ({ params }) => {
  const { handler } = params
  const bannerResponse = await getBanner(BannerEntity.CATEGORY, handler)
  const banner = bannerResponse.data
  console.log("Category page, banner", bannerResponse)
  return (
    <>
      <CategoryTemplate
        type='products'
        handler={handler}
        banner={banner || undefined}
      />
    </>
  )
}

export default Page

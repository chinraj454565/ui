"use client"
import OImage from "@/modules/common/components/o-image"
import Link from "next/link"
import type { FC } from "react"
import BrandIntro from "../components/brand-intro"
import FeaturedBrandsSection from "../components/feature-brands"
import Brands from "../components/brands"
import Carousel from "../sections/carousel"
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link"

interface BrandsTemplateProps {}

const BrandsTemplate: FC<BrandsTemplateProps> = async () => {
  const { data } = useDynamicLink({
    slug: "web-brands-above-explore-all-brands",
  });

  const sliders = data?.data?.links?.map((item) => ({
    id: item.id,
    image: item.image,
    link: item.url,
  })) || [];

  return (
    <div className='container'>
      <BrandIntro />
      <Carousel sliders={sliders || []} />
      {/* <FeaturedBrandsSection /> */}
      <Brands />
    </div>
  )
}

export default BrandsTemplate

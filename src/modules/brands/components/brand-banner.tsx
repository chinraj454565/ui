import OImage from "@/modules/common/components/o-image"
import { IBanner } from "@/modules/types/banner"
import { IBrand } from "@/modules/types/brand"
import type { FC } from "react"

interface BrandBannerProps {
  brand: IBrand
  banner: IBanner
}

const BrandBanner: FC<BrandBannerProps> = ({ brand, banner }) => {
  return (
    <div className='container mb-4'>
      <div className='bg-[#EFEEE3] rounded-lg p-4 items-center grid md:grid-cols-2 gap-4'>
        <p>{brand.description}</p>
        <OImage src={banner.image} alt={brand.title} width={500} height={500} />
      </div>
    </div>
  )
}

export default BrandBanner

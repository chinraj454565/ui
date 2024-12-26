"use client"

import OImage from "@/modules/common/components/o-image"
import { IBanner } from "@/modules/types/banner"
import type { FC } from "react"

interface CategoryBannerProps {
  banner: IBanner
}

const CategoryBanner: FC<CategoryBannerProps> = ({ banner }) => {
  return (
    <div className='container'>
      <OImage
        src={banner.image}
        alt={"Featured Banner"}
        width={1200}
        height={1200}
      />
    </div>
  )
}

export default CategoryBanner

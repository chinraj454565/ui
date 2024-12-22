import OImage from "@/modules/common/components/o-image"
import { IBanner } from "@/modules/types/banner"
import { Box } from "@mantine/core"
import type { FC } from "react"

interface CategoryBannerProps {
  banner: IBanner
}

const CategoryBanner: FC<CategoryBannerProps> = ({ banner }) => {
  return (
    <Box>
      <OImage
        src={banner.image}
        alt={"Featured Banner"}
        width={1000}
        height={1000}
      />
    </Box>
  )
}

export default CategoryBanner

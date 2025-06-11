import { FC } from "react"
import { Container, Title, Text } from "@mantine/core"
import Image from "next/image"
import { IBanner } from "@/modules/types/banner"
import { ITag } from "../templates"
import OImage from "@/modules/common/components/o-image"

interface TagBannerProps {
  banner: IBanner
  tag?: ITag
}

const TagBanner: FC<TagBannerProps> = ({ banner, tag }) => {
  if (!banner) return null

  return (
    <div className='mb-3'>
      {/* Background Image */}
      {banner.image && (
        <OImage
          src={banner.image}
          alt={tag?.title || "Tag Banner"}
          width={1000}
          height={320}
          className=' h-64 md:h-80 lg:h-96'
        />
      )}
    </div>
  )
}

export default TagBanner

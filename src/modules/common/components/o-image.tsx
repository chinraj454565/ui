import { cn } from "@/modules/core/lib/cn"
import { ImageLoaderProps, wsrvLoader } from "@/modules/core/lib/image-loader"
import { Box, Image } from "@mantine/core"
import NextImage from "next/image"
import type { FC } from "react"

export interface OImageProps extends ImageLoaderProps {
  alt: string
  className?: string
  notCld?: boolean
  notModal?: boolean
  ref?: React.RefObject<HTMLImageElement>
  onMouseEnter?: (e: React.MouseEvent<HTMLImageElement>) => void
  onMouseLeave?: (e: React.MouseEvent<HTMLImageElement>) => void
  onLoad?: (e: React.MouseEvent<HTMLImageElement>) => void
  onMouseMove?: (e: React.MouseEvent<HTMLImageElement>) => void
}

const isGif = (src: string) => {
  return src.endsWith(".gif")
}

const OImage: FC<OImageProps> = ({
  src,
  ref,
  width,
  onLoad,
  quality,
  height,
  alt,
  fit,
  a,
  blur,
  output,
  className,
  notCld,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
}) => {
  const url = notCld
    ? (process.env.NEXT_PUBLIC_LIVE_URL || window.location.origin) + src
    : process.env.NEXT_PUBLIC_ASSETS_URL + "/" + src
  return (
    <>
      <Box className={className}>
        <Image
          component={NextImage}
          src={url}
          ref={ref}
          width={width}
          alt={alt}
          className={cn("w-full h-full rounded-md", className)}
          height={height}
          loader={({ src, width, quality }) =>
            wsrvLoader({ src, width, quality, height, fit, a, blur, output })
          }
          onError={(e) => {
            console.log(e)
          }}
          objectFit={fit}
          objectPosition={a}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onMouseMove={onMouseMove}
          onLoad={onLoad}
        ></Image>
      </Box>
    </>
  )
}

export default OImage

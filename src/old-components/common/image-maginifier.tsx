import { cn } from "@/libs/cn"
import OImage from "@/modules/common/components/o-image"
import { useState } from "react"

interface ImageMagnifierProps {
  src: string
  className: string
  width: number
  height: number
  alt: string
  magnifierHeight?: number
  magnifierWidth?: number
  zoomLevel?: number
}

const ImageMagnifier = ({
  src,
  className,
  width,
  height,
  alt,
  magnifierHeight = 150,
  magnifierWidth = 150,
  zoomLevel = 2,
}: ImageMagnifierProps) => {
  const [showMagnifier, setShowMagnifier] = useState(false)
  const [[imgWidth, imgHeight], setSize] = useState([0, 0])
  const [[x, y], setXY] = useState([0, 0])

  // const mouseEnter = (e: React.MouseEvent<HTMLImageElement>) => {
  // 	const el = e.currentTarget;

  // 	const { width, height } = el.getBoundingClientRect();
  // 	setSize([width, height]);
  // 	setShowMagnifier(true);
  // };

  // const mouseLeave = (e: React.MouseEvent<HTMLImageElement>) => {
  // 	e.preventDefault();
  // 	setShowMagnifier(false);
  // };

  // const mouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
  // 	const el = e.currentTarget;
  // 	const { top, left } = el.getBoundingClientRect();

  // 	const x = e.pageX - left - window.scrollX;
  // 	const y = e.pageY - top - window.scrollY;

  // 	setXY([x, y]);
  // };

  return (
    <div className={cn(" inline-block", className)}>
      <OImage
        src={src}
        className={className}
        width={width}
        height={height}
        alt={alt}
        onMouseEnter={(e) => {
          const elem = e.currentTarget
          const { width, height } = elem.getBoundingClientRect()
          setSize([width, height])
          setShowMagnifier(true)
        }}
        onMouseMove={(e) => {
          const elem = e.currentTarget
          const { top, left } = elem.getBoundingClientRect()
          const x = e.pageX - left - window.pageXOffset
          const y = e.pageY - top - window.pageYOffset
          setXY([x, y])
        }}
        onMouseLeave={(e) => {
          e.preventDefault()
          setShowMagnifier(false)
        }}
      />

      <div
        className='hidden md:block'
        style={{
          display: showMagnifier ? "" : "none",
          position: "absolute",
          pointerEvents: "none",
          height: `${magnifierHeight}px`,
          width: `${magnifierWidth}px`,
          opacity: "1",
          border: "1px solid lightgrey",
          backgroundColor: "white",
          borderRadius: "5px",
          backgroundImage: `url('${
            process.env.NEXT_PUBLIC_ASSETS_URL + "/" + src
          }')`,
          backgroundRepeat: "no-repeat",
          top: `${y - magnifierHeight / 2}px`,
          left: `${x - magnifierWidth / 2}px`,
          backgroundSize: `${imgWidth * zoomLevel}px ${
            imgHeight * zoomLevel
          }px`,
          backgroundPositionX: `${-x * zoomLevel + magnifierWidth / 2}px`,
          backgroundPositionY: `${-y * zoomLevel + magnifierHeight / 2}px`,
        }}
      />
    </div>
  )
}

export default ImageMagnifier

import OImage, { OImageProps } from "@/modules/common/components/o-image"
import { IProduct } from "@/modules/types/skinAnalysis"
import type { FC } from "react"

interface ProductImageProps extends Omit<OImageProps, "src" | "alt"> {
  product: IProduct
  alt?: string
}

const ProductImage: FC<ProductImageProps> = ({ product, alt, ...props }) => {
  return (
    <OImage
      {...props}
      notCld={!product?.thumbnail}
      src={product?.thumbnail}
      alt={alt || product?.title || ""}
    />
  )
}

export default ProductImage

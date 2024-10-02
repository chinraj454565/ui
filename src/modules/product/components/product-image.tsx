import OImage, { OImageProps } from "@/modules/common/components/o-image"
import { IImage } from "@/modules/types/image"
import {
  IProduct,
  IProductImages,
  IProductVariant,
} from "@/modules/types/product"
import type { FC } from "react"

interface ProductImageProps extends Omit<OImageProps, "src" | "alt"> {
  product?: IProduct
  currentVariant?: IProductVariant
  thumbnail?: IImage
  images?: IProductImages[]
  alt?: string
}

const ProductImage: FC<ProductImageProps> = ({
  product,
  currentVariant,
  thumbnail,
  images,
  alt,
  ...props
}) => {
  return (
    <OImage
      {...props}
      src={
        currentVariant?.productThumbnail?.url ||
        thumbnail?.url ||
        images?.[0]?.image?.url ||
        product?.productThumbnail?.url ||
        product?.productImages?.[0]?.image?.url ||
        "/no-image.jpg"
      }
      alt={alt || product?.title || ""}
    />
  )
}
export default ProductImage

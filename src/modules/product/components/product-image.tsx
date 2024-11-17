import OImage, { OImageProps } from "@/modules/common/components/o-image"
import { IProduct, IProductVariant } from "@/modules/types/product"
import type { FC } from "react"

interface ProductImageProps extends Omit<OImageProps, "src" | "alt"> {
  product?: IProduct
  currentVariant?: IProductVariant
  thumbnail?: string
  images?: string[]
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
      notCld={
        !(
          thumbnail ||
          currentVariant?.thumbnail ||
          images?.[0] ||
          product?.thumbnail ||
          product?.images?.[0]
        )
      }
      src={
        thumbnail ||
        currentVariant?.thumbnail ||
        images?.[0] ||
        product?.thumbnail ||
        product?.images?.[0] ||
        "/no-image.jpg"
      }
      alt={alt || product?.title || ""}
    />
  )
}
export default ProductImage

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
  console.log("ProductImage", {
    thumbnail,
    currentVariant,
    currentVariantImages: currentVariant?.images,
    product,
    productImages: product?.images,
  })
  return (
    <OImage
      {...props}
      notCld={
        !(
          thumbnail ||
          currentVariant?.thumbnail ||
          currentVariant?.images?.[0]?.image ||
          images?.[0] ||
          product?.thumbnail ||
          product?.images?.[0] ||
          product?.variants?.[0]?.thumbnail ||
          product?.variants?.[0]?.images?.[0]?.image
        )
      }
      src={
        thumbnail ||
        currentVariant?.thumbnail ||
        currentVariant?.images?.[0]?.image ||
        images?.[0] ||
        product?.thumbnail ||
        product?.images?.[0] ||
        product?.variants?.[0]?.thumbnail ||
        product?.variants?.[0]?.images?.[0]?.image ||
        "/no-image.jpg"
      }
      alt={alt || product?.title || ""}
    />
  )
}
export default ProductImage

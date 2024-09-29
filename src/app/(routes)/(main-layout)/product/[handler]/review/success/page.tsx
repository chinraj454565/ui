import ProductReviewSuccessTemplate from "@/modules/product-review/templates/success"
import type { FC } from "react"

interface ProductReviewSuccessPageProps {
  params: {
    handler: string
  }
}

const ProductReviewSuccessPage: FC<ProductReviewSuccessPageProps> = ({
  params,
}) => {
  return (
    <div>
      <ProductReviewSuccessTemplate productHandle={params.handler} />
    </div>
  )
}
export default ProductReviewSuccessPage

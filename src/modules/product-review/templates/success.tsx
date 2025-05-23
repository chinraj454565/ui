import { Button, Divider } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"

interface ProductReviewSuccessTemplateProps {
  productHandle: string
}

const ProductReviewSuccessTemplate: FC<ProductReviewSuccessTemplateProps> = ({
  productHandle,
}) => {
  return (
    <div className='max-w-5xl mx-auto flex flex-col items-center py-10 justify-center gap-3'>
      <h1 className='text-center  uppercase font-semibold'>
        Thank you for submitting your review
      </h1>
      <Divider className='border-gray-600' />
      <p className='text-center text-primary'>
        Reviews are typically posted within 72 hours of the time you submit
        them, so stay tuned. Thank you for helping to make the Beauty Barn
        community better!
      </p>
      <Button
        component={Link}
        className='uppercase'
        href={`/product/${productHandle}`}
      >
        Continue Shopping
      </Button>
    </div>
  )
}
export default ProductReviewSuccessTemplate

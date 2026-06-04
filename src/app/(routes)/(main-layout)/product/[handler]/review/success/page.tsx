import ProductReviewSuccessTemplate from "@/modules/product-review/templates/success"

export default async function ProductReviewSuccessPage({
  params,
}: {
  params: Promise<{ handler: string }>
}) {
  const { handler } = await params

  return (
    <div>
      <ProductReviewSuccessTemplate productHandle={handler} />
    </div>
  )
}

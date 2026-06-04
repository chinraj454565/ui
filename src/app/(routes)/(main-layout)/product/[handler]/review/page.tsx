import ProductReviewTemplate from "@/modules/product-review/templates/review";

export default async function ReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ handler: string }>;
  searchParams: Promise<{ name?: string; image?: string }>;
}) {
  const { handler } = await params;
  // When the review is opened from an order, `handler` is the product id and
  // the product can't be resolved by slug — the order card forwards the
  // snapshot name/image so we can still render the product header.
  const { name, image } = await searchParams;

  return (
    <div className="mb-10">
      <ProductReviewTemplate
        handler={handler}
        productName={name}
        productImage={image}
      />
    </div>
  );
}

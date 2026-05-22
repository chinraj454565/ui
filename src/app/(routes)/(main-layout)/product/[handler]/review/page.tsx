import ProductReviewTemplate from "@/modules/product-review/templates/review";

export default function ReviewPage({
  params,
}: {
  params: { handler: string };
}) {
  const { handler } = params;
  return (
    <div className="mb-10">
      <ProductReviewTemplate handler={handler} />
    </div>
  );
}

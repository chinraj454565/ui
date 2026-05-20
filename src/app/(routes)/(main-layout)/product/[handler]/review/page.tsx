import ProductReviewTemplate from "@/modules/product-review/templates/review";

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ handler: string }>;
}) {
  const { handler } = await params;
  return (
    <div className="mb-10">
      <ProductReviewTemplate handler={handler} />
    </div>
  );
}

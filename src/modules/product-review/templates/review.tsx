"use client";

import { api } from "@/api";
import { IApiError } from "@/api/types/index";
import { useTurnstile } from "@/modules/common/hooks/use-turnstile";
import { populateError } from "@/modules/core/lib/error";
import ProductImage from "@/modules/product/components/product-image";
import { IProduct } from "@/modules/types/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Badge, Button, Input, InputLabel, Skeleton } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm, type Control } from "react-hook-form";
import { Rating, Textarea, TextInput } from "react-hook-form-mantine";
import { toast } from "react-toastify";
import { useProduct } from "../../product/queries/use-product";
import { ReviewFormValues, reviewSchema } from "../schema";
import { useIsReviewModuleEnabled } from "@/modules/core/queries/use-is-review-enabled";
import { ReviewImageUpload } from "@/modules/common/components/review-image-upload";
import { useSession } from "@/modules/auth/queries/use-session";
import {
  REQUIRE_VERIFIED_PURCHASE,
  useHasPurchasedProduct,
} from "../queries/use-has-purchased-product";

interface ProductReviewTemplateProps {
  /** Either a product slug (from the product page) or a product id (from an order). */
  handler: string;
  /** Snapshot fallbacks forwarded when reviewing from an order (id-only route). */
  productName?: string;
  productImage?: string;
}

// Product ids are UUIDs; product slugs are human-readable. The product detail
// API only resolves by slug, so we detect ids and use them directly as the
// review target instead of trying (and failing) to look them up.
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ProductReviewTemplate: React.FC<ProductReviewTemplateProps> = ({
  handler,
  productName,
  productImage,
}) => {
  const router = useRouter();

  const handlerIsProductId = UUID_RE.test(handler);
  // Only hit product-search when we have a slug; a UUID never matches a slug.
  const { product, isLoading } = useProduct(handlerIsProductId ? "" : handler);

  // The id we actually submit the review against.
  const productId = handlerIsProductId ? handler : product?.id;

  const displayTitle = product?.title ?? productName ?? "";

  const { isEnabled: isReviewModuleEnabled, isLoading: isLoadingReviewModule } =
    useIsReviewModuleEnabled();

  const { customer, isLoading: isSessionLoading } = useSession();
  const { hasPurchased, isChecking } = useHasPurchasedProduct(
    productId,
    customer?.id,
  );

  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const form = useForm<ReviewFormValues>({
    defaultValues: {
      title: "",
      rating: 0,
      review: "",
      imagePaths: [],
    },
    resolver: zodResolver(reviewSchema),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: ReviewFormValues) =>
      api.productReview.createStoreProductReview(productId as string, {
        title: data.title?.trim() || undefined,
        content: data.review,
        stars: data.rating,
        recommended: null,
        images:
          data.imagePaths?.map((url, index) => ({
            url,
            sortOrder: index,
          })) ?? [],
      }),
    onMutate: () => setSubmitMessage(null),
    onSuccess: async () => {
      toast.success("Review submitted successfully.");

      queryClient.invalidateQueries({ queryKey: ["averageRating", productId] });
      queryClient.invalidateQueries({
        queryKey: ["product-reviews", productId],
      });

      router.push(`/product/${handler}/review/success`);
    },
    onError: (error: IApiError) => {
      populateError(form, error);

      const data = error?.response?.data;
      const fieldErrors = data?.errors;
      const hasFieldErrors =
        !!fieldErrors &&
        (Array.isArray(fieldErrors)
          ? fieldErrors.length > 0
          : Object.keys(fieldErrors).length > 0);

      // Surface server-side rejections (e.g. "Require Verified Purchase" is on
      // and the customer hasn't bought this product) both inline and as a toast.
      const message =
        data?.message ||
        "Something went wrong while submitting your review. Please try again.";
      if (!hasFieldErrors) {
        setSubmitMessage(message);
        toast.error(message);
      }
    },
  });

  const onSubmit = (data: ReviewFormValues) => {
    if (!productId) {
      toast.error(
        "We couldn't identify this product. Please open the review from the product page or from your order.",
      );
      return;
    }
    mutation.mutate(data);
  };

  const { TurnstileComponent, isVerified } = useTurnstile();

  // Show loading state while checking if review module is enabled
  if (isLoadingReviewModule) {
    return (
      <div className="max-w-6xl mx-auto w-full p-4">
        <h2 className="text-lg uppercase font-semibold mb-4">Rate & Review</h2>
        <div className="text-center py-8">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Show disabled message if review module is not enabled
  if (!isReviewModuleEnabled) {
    return (
      <div className="max-w-6xl mx-auto w-full p-4">
        <h2 className="text-lg uppercase font-semibold mb-4">Rate & Review</h2>
        <div className="text-center py-8">
          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              Writing Review Not Available
            </h3>
            <p className="text-gray-600">
              Product reviews are currently disabled. Please check back later.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Verified-purchase gate: only customers who bought this product may review
  // it. REQUIRE_VERIFIED_PURCHASE is the front-end mirror of the admin setting
  // (the storefront API can't read it); the server is the final authority.
  const purchaseGateActive = REQUIRE_VERIFIED_PURCHASE && !!customer;
  const gateResolving =
    REQUIRE_VERIFIED_PURCHASE &&
    (isSessionLoading ||
      (purchaseGateActive && (isLoading || isChecking || !productId)));

  if (gateResolving) {
    return (
      <div className="max-w-6xl mx-auto w-full p-4">
        <h2 className="text-lg uppercase font-semibold mb-4">Rate & Review</h2>
        <div className="text-center py-8">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (purchaseGateActive && !hasPurchased) {
    return (
      <div className="max-w-6xl mx-auto w-full p-4">
        <h2 className="text-lg uppercase font-semibold mb-4">Rate & Review</h2>
        <div className="text-center py-8">
          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              Verified purchase required
            </h3>
            <p className="text-gray-600">
              Only customers who have purchased this product can write a review.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="max-w-6xl mx-auto w-full p-4">
        <h2 className="text-lg uppercase font-semibold mb-4">Rate & Review</h2>

        <div className="flex items-center">
          {isLoading ? (
            <Skeleton height={100} width={100} />
          ) : (
            <ProductImage
              product={product as IProduct}
              thumbnail={!product ? productImage || undefined : undefined}
              alt={displayTitle}
              className="rounded-md max-w-[150px] max-h-[150px]"
              width={150}
              height={150}
            />
          )}
          <div className="ml-3">
            <div className="font-medium">
              {isLoading ? <Skeleton height={10} width={200} /> : displayTitle}
            </div>
            {product?.productCategories?.[0]?.category && (
              <Badge>{product?.productCategories?.[0]?.category?.name}</Badge>
            )}

            <div className="my-3">
              <Input.Wrapper
                label="Rate this product"
                error={form.formState.errors.rating?.message}
              >
                <Rating
                  control={form.control}
                  size="xl"
                  color="pink"
                  name="rating"
                />
              </Input.Wrapper>
            </div>
          </div>
        </div>

        <div className="mb-4 max-w-md">
          <InputLabel>Heading</InputLabel>
          <TextInput
            name="title"
            placeholder="Write a heading for your review"
            control={form.control}
          />
        </div>

        <div className="mb-4 max-w-md">
          <div className="flex w-full justify-between">
            <InputLabel>Review (Optional)</InputLabel>
            <p className="text-sm text-gray-500">
              {form.watch("review")?.length || 0} characters
            </p>
          </div>
          <Textarea
            name="review"
            placeholder="Write your review (optional)"
            control={form.control}
          />
        </div>

        <div className="mb-4 max-w-md">
          <InputLabel>Add Photos (Optional)</InputLabel>
          <p className="text-sm text-gray-500 mb-2">
            Help others by sharing photos of this product
          </p>
          <ReviewImageUpload
            // RHF's 3-param Control isn't assignable to the component's
            // Control<any> prop; widen at the call site.
            control={form.control as unknown as Control<Record<string, unknown>>}
            name="imagePaths"
            maxCount={10}
          />
        </div>

        {submitMessage && (
          <Alert color="red" variant="light" className="mb-4 max-w-md">
            {submitMessage}
          </Alert>
        )}

        {TurnstileComponent}

        <Button
          loading={mutation.isPending}
          disabled={
            !isVerified ||
            form.watch("rating") <= 0 ||
            !productId ||
            isLoading
          }
          fullWidth
          color="primary"
          type="submit"
          className="md:w-1/6 w-full"
        >
          Save
        </Button>
      </div>
    </form>
  );
};

export default ProductReviewTemplate;

"use client";

import { api } from "@/api";
import { IApiError } from "@/api/types/index";
import { useSession } from "@/modules/auth/queries/use-session";
import { useTurnstile } from "@/modules/common/hooks/use-turnstile";
import { populateError } from "@/modules/core/lib/error";
import ProductImage from "@/modules/product/components/product-image";
import { IProduct } from "@/modules/types/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { Badge, Button, Input, InputLabel, Skeleton } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm, type Control } from "react-hook-form";
import { Rating, Textarea, TextInput } from "react-hook-form-mantine";
import { toast } from "react-toastify";
import { useProduct } from "../../product/queries/use-product";
import { ReviewFormValues, reviewSchema } from "../schema";
import useSetting from "@/modules/store-settings/queries/use-settings";
import { ReviewImageUpload } from "@/modules/common/components/review-image-upload";

interface ProductReviewTemplateProps {
  handler: string;
}

const ProductReviewTemplate: React.FC<ProductReviewTemplateProps> = ({
  handler,
}) => {
  const { product, isLoading } = useProduct(handler);
  const { customer } = useSession();
  const router = useRouter();
  const { data: isReviewModuleEnabled, isLoading: isLoadingReviewModule } =
    useSetting({
      key: "product_review_module_enable",
    });

  const form = useForm<ReviewFormValues>({
    defaultValues: {
      rating: 0,
      review: "",
      imagePaths: [],
    },
    resolver: zodResolver(reviewSchema),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: ReviewFormValues) =>
      api.productReview.createStoreProductReview(product?.id as string, {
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
    onSuccess: async (response) => {
      toast.success("Review submitted successfully.");

      queryClient.invalidateQueries({
        queryKey: ["averageRating", product?.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["checkReview", product?.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["product-reviews", product?.id],
      });

      router.push(`/product/${handler}/review/success`);
    },
    onError: (error: IApiError) => {
      populateError(form, error);
      if (
        !error?.response?.data?.errors.length &&
        error?.response?.data?.message
      ) {
        toast.error(error?.response?.data?.message);
      }
    },
  });

  const onSubmit = (data: ReviewFormValues) => {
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

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="max-w-6xl mx-auto w-full p-4">
        <h2 className="text-lg uppercase font-semibold mb-4">Rate & Review</h2>

        <div className="flex items-center">
          {!isLoading && product && (
            <ProductImage
              product={product as IProduct}
              alt={product?.title}
              className="rounded-md max-w-[150px] max-h-[150px]"
              width={150}
              height={150}
            />
          )}
          {isLoading && <Skeleton height={100} width={100} />}
          <div className="ml-3">
            <p className="font-medium">
              {!isLoading ? (
                product?.title
              ) : (
                <Skeleton height={10} width={200} />
              )}
            </p>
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

        {TurnstileComponent}

        <Button
          loading={mutation.isPending}
          disabled={!isVerified || form.watch("rating") <= 0}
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

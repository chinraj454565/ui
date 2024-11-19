"use client"

import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { usePagination } from "@/modules/common/hooks/usePagination"
import { populateError } from "@/modules/core/lib/error"
import ProductImage from "@/modules/product/components/product-image"
import { IProduct } from "@/modules/types/product"
import { zodResolver } from "@hookform/resolvers/zod"
import { Badge, Button, Input, InputLabel, Skeleton } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import React from "react"
import { useForm } from "react-hook-form"
import { Rating, Textarea } from "react-hook-form-mantine"
import { toast } from "react-toastify"
import { useProduct } from "../../product/queries/use-product"
import { ReviewFormValues, reviewSchema } from "../schema"

interface ProductReviewTemplateProps {
  handler: string
}

const ProductReviewTemplate: React.FC<ProductReviewTemplateProps> = ({
  handler,
}) => {
  const { product, isLoading } = useProduct(handler)
  const { customer } = useSession()
  const router = useRouter()

  const handleRatingChange = (value: number) => {
    form.setValue("rating", value)
  }

  const form = useForm<ReviewFormValues>({
    defaultValues: {
      rating: 0,
      review: "",
    },
    resolver: zodResolver(reviewSchema),
  })

  const { requestParams } = usePagination()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: ReviewFormValues) =>
      api.productReview.create({
        productId: product?.id,
        customerId: customer?.id,
        rating: data.rating,
        comment: data.review,
      }),
    onSuccess: async (response) => {
      toast.success("Review submitted successfully.")

      queryClient.setQueryData(
        ["product-reviews", product?.id, requestParams()],
        (oldData: any) => {
          return {
            ...oldData,
            data: {
              ...oldData?.data,
              data: [response?.data?.data, ...(oldData?.data?.data || [])],
            },
          }
        }
      )

      queryClient.setQueryData(["checkReview", product?.id], (oldData: any) => {
        return {
          ...oldData,
          hasReviewed: true,
        }
      })

      queryClient.invalidateQueries({
        queryKey: ["averageRating", product?.id],
      })

      router.push(`/product/${handler}/review/success`)
    },
    onError: (error: IApiError) => {
      populateError(form, error)
    },
  })

  const reviewLength = form.watch("review")?.length || 0

  const onSubmit = (data: ReviewFormValues) => {
    mutation.mutate(data)
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className='max-w-6xl mx-auto w-full p-4'>
        <h2 className='text-lg uppercase font-semibold mb-4'>Rate & Review</h2>

        <div className='flex items-center'>
          {!isLoading && product && (
            <ProductImage
              product={product as IProduct}
              alt={product?.title}
              width={150}
              height={150}
            />
          )}
          {isLoading && <Skeleton height={100} width={100} />}
          <div className='ml-3'>
            <p className='font-medium'>
              {!isLoading ? (
                product?.title
              ) : (
                <Skeleton height={10} width={200} />
              )}
            </p>
            {product?.productCategory && (
              <Badge>{product?.productCategory?.name}</Badge>
            )}

            <div className='my-3'>
              <Input.Wrapper
                label='Rate this product'
                error={form.formState.errors.rating?.message}
              >
                <Rating
                  control={form.control}
                  size='xl'
                  color='pink'
                  name='rating'
                />
              </Input.Wrapper>
            </div>
          </div>
        </div>

        <div className='mb-4 max-w-md'>
          <div className='flex w-full justify-between'>
            <InputLabel>Review</InputLabel>
            <p className='text-sm text-gray-500'>{reviewLength} characters</p>
          </div>
          <Textarea
            name='review'
            placeholder='Write your review'
            control={form.control}
          />
          <p className='text-sm text-gray-500 text-end'>Min. 50 Characters</p>
        </div>

        <Button
          loading={mutation.isPending}
          fullWidth
          color='primary'
          type='submit'
          className='w-1/6'
        >
          Save
        </Button>
      </div>
    </form>
  )
}

export default ProductReviewTemplate

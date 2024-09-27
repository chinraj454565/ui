"use client"

import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { usePagination } from "@/modules/common/hooks/usePagination"
import { populateError } from "@/modules/core/lib/error"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button, Divider, Rating, Text } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import React from "react"
import { useForm } from "react-hook-form"
import { Textarea } from "react-hook-form-mantine"
import { toast } from "react-toastify"
import { useProduct } from "../../product/queries/use-product"
import { ReviewFormValues, reviewSchema } from "../schema"

interface ProductReviewTemplateProps {
  handler: string
}

const ProductReviewTemplate: React.FC<ProductReviewTemplateProps> = ({
  handler,
}) => {
  const { product } = useProduct(handler)
  const { customer } = useSession()
  const router = useRouter()

  const handleRatingChange = (value: number) => {
    form.setValue("rating", value)
  }

  const form = useForm<ReviewFormValues>({
    defaultValues: {
      rating: 0,
      review:
        "Hello this is new reviewwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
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

      router.push(`/product/${handler}`)
    },
    onError: (error: IApiError) => {
      populateError(form, error)
    },
  })

  const onSubmit = (data: ReviewFormValues) => {
    console.log("data", data)
    mutation.mutate(data)
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className='max-w-6xl mx-auto w-full p-4'>
        <h2 className='text-2xl text-center font-bold mb-4'>Rate & Review</h2>
        <Divider className='border-gray-300' />

        <div className='my-7'>
          <p className='font-medium'>{product?.title}</p>
          <p className='font-medium'>{product?.productCategory?.name}</p>
          <p className='text-sm'>
            Size: {product?.variants?.[0]?.optionValues?.[0]?.value}
          </p>
        </div>

        <Divider className='border-gray-300' />

        <div className='my-4'>
          <p className='font-semibold text-sm mb-2'>Rate this product</p>
          <div className='flex'>
            <Rating
              size={"xl"}
              name='rating'
              value={form.watch("rating")}
              onChange={handleRatingChange}
            />
            {form.formState.errors.rating && (
              <Text color='red' size='sm' mt={5}>
                {form?.formState?.errors?.rating?.message}
              </Text>
            )}
          </div>
        </div>

        <div className='mb-4'>
          <label htmlFor='review' className='font-semibold block mb-2'>
            Review
          </label>
          <Textarea
            name='review'
            placeholder='Write your review'
            control={form.control}
          />
          <p className='text-sm text-gray-500 text-end'>Min. 50 Characters</p>
        </div>

        <Button fullWidth color='primary' type='submit' className='w-1/6'>
          Save
        </Button>
      </div>
    </form>
  )
}

export default ProductReviewTemplate

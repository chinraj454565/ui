"use client"
import { api } from "@/api"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button, TextInput } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { z } from "zod"

const discountFormSchema = z.object({
  code: z.string(),
})

type DiscountFormData = z.infer<typeof discountFormSchema>

const DiscountFormCheckout = ({
  hideTotalSaving = false,
}: {
  hideTotalSaving?: boolean
}) => {
  const { cart } = useCartManager()
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<DiscountFormData>({
    resolver: zodResolver(discountFormSchema),
  })

  const applyCouponMutation = useMutation({
    mutationFn: async (code: string) => {
      if (!cart?.id) throw new Error("Cart not found")
      return api.cart.applyCoupon({
        cartId: cart.id,
        code,
      })
    },
    onSuccess: () => {
      toast.success("Coupon applied successfully")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
      reset() // Clear the form
    },
    onError: (error: any) => {
      setError("code", {
        message: error.response?.data?.message || "Failed to apply coupon",
      })
    },
  })

  const removeCouponMutation = useMutation({
    mutationFn: async () => {
      if (!cart?.id) throw new Error("Cart not found")
      return api.cart.removeCoupon(cart.id)
    },
    onSuccess: () => {
      toast.success("Coupon removed successfully")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to remove coupon")
    },
  })

  const onSubmit = async (data: DiscountFormData) => {
    await applyCouponMutation.mutateAsync(data.code)
  }

  const handleRemoveCoupon = async () => {
    await removeCouponMutation.mutateAsync()
  }

  return (
    <>
      <div className='space-y-2 lg:max-w-[90%]'>
        <div className='flex items-center '>
          <h2 className='text-sm font-semibold whitespace-nowrap'>
            Coupon code
          </h2>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='flex gap-3 items-center'
        >
          <div className='flex'>
            <TextInput
              {...register("code")}
              placeholder='Coupon code'
              error={errors.code?.message}
              styles={{
                input: {
                  backgroundColor: "#F4F4F4",
                  padding: "10px",
                },
              }}
              className='pr-2'
            />
            <Button
              type='submit'
              loading={applyCouponMutation.isPending}
              disabled={applyCouponMutation.isPending}
              className='w-[120px]'
            >
              Apply
            </Button>
          </div>
        </form>

        {cart?.cartDiscounts?.length ? (
          <div className='space-y-2'>
            <p className='text-sm font-semibold'>Applied Coupons:</p>
            {cart.cartDiscounts.map((discount) => (
              <div
                key={discount.cartId}
                className='flex items-center justify-between bg-gray-50 p-2 rounded'
              >
                <div>
                  <p className='text-sm font-medium'>
                    {discount.discount.code} ({discount.discount.name})
                  </p>
                  {discount.discount.type === "percentage" ? (
                    <p className='text-xs text-gray-500'>
                      {discount.discount.amount}% off
                    </p>
                  ) : (
                    <p className='text-xs text-gray-500'>
                      ₹{discount.discount.totalAmount} off
                    </p>
                  )}
                </div>
                <Button
                  variant='subtle'
                  color='red'
                  size='xs'
                  onClick={handleRemoveCoupon}
                  loading={removeCouponMutation.isPending}
                  disabled={removeCouponMutation.isPending}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  )
}

export default DiscountFormCheckout

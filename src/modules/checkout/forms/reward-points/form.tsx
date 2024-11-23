"use client"
import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { NumberInput } from "react-hook-form-mantine"
import { HiPlus } from "react-icons/hi2"
import { toast } from "react-toastify"
import { rewardPointFormSchema, type RewardPointFormData } from "./schema"

const RewardPointForm = () => {
  const { cart } = useCartManager()
  const { customer } = useSession()
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<RewardPointFormData>({
    defaultValues: {
      rewardPoints: 0,
    },
    resolver: zodResolver(rewardPointFormSchema),
  })

  const applyRewardPointsMutation = useMutation({
    mutationFn: async (points: number) => {
      if (!cart?.id) throw new Error("Cart not found")
      return api.cart.applyRewardPoints(cart.id, points)
    },
    onSuccess: () => {
      toast.success("Reward points applied successfully")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
      reset()
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to apply reward points"
      )
    },
  })

  const removeRewardPointsMutation = useMutation({
    mutationFn: async () => {
      if (!cart?.id) throw new Error("Cart not found")
      return api.cart.removeRewardPoints(cart.id)
    },
    onSuccess: () => {
      toast.success("Reward points removed successfully")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to remove reward points"
      )
    },
  })

  const onSubmit = async (data: RewardPointFormData) => {
    if (data.rewardPoints > (customer?.rewardAccount?.points || 0)) {
      toast.error("Not enough reward points available")
      return
    }
    await applyRewardPointsMutation.mutateAsync(data.rewardPoints, {
      onSuccess: () => {
        reset()
      },
    })
  }

  return (
    <div className='space-y-4'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex gap-2 items-center mb-3'
      >
        <HiPlus size={20} />
        <NumberInput
          control={control}
          name='rewardPoints'
          placeholder='Enter Reward Points'
          error={errors.rewardPoints?.message}
          className='flex-1'
        />
        <Button
          variant='default'
          radius='md'
          type='submit'
          loading={applyRewardPointsMutation.isPending}
          disabled={applyRewardPointsMutation.isPending}
        >
          Apply
        </Button>
      </form>

      {cart?.rewardPointsApplied ? (
        <div className='flex items-center justify-between bg-gray-50 p-2 rounded'>
          <div>
            <p className='text-sm font-medium'>
              Applied Points: {cart.rewardPointsApplied}
            </p>
            <p className='text-xs text-gray-500'>
              Value: ₹{cart.rewardPointValue}
            </p>
          </div>
          <Button
            variant='subtle'
            color='red'
            size='xs'
            onClick={() => removeRewardPointsMutation.mutateAsync()}
            loading={removeRewardPointsMutation.isPending}
            disabled={removeRewardPointsMutation.isPending}
          >
            Remove
          </Button>
        </div>
      ) : (
        ""
      )}
    </div>
  )
}

export default RewardPointForm

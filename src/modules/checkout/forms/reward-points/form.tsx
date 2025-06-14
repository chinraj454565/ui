"use client"
import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { useIsRewardModuleEnabled } from "@/modules/checkout/hooks/use-reward-module-settings"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEffect, useRef } from "react"
import { useForm } from "react-hook-form"
import { TextInput } from "react-hook-form-mantine"
import { toast } from "react-toastify"
import { rewardPointFormSchema, type RewardPointFormData } from "./schema"

const RewardPointForm = ({
  autoApplyPoints = false,
  onLoading,
  onLoaded,
}: {
  autoApplyPoints?: boolean
  onLoading?: (loading: boolean) => void
  onLoaded?: (loaded: boolean) => void
}) => {
  const { cart } = useCartManager()
  const { customer } = useSession()
  const queryClient = useQueryClient()

  // Get customer reward points from the hook
  const customerRewardPoints = useCustomerRewardPoints()

  // Check if reward module is enabled
  const { isEnabled: isRewardModuleEnabled, isLoading: isRewardModuleLoading } =
    useIsRewardModuleEnabled()

  // Get reward module settings
  const { data: maxRedeemablePointsSetting } = useSetting({
    key: "rewarding_module_max_redeemable_points",
  })

  const { data: minCartTotalSetting } = useSetting({
    key: "rewarding_module_min_cart_total",
  })

  const maxRedeemablePoints = Number(
    maxRedeemablePointsSetting?.data?.data?.value || 0
  )
  const minCartTotal = Number(minCartTotalSetting?.data?.data?.value || 0)

  // Track if auto-apply has been attempted
  const autoApplyAttempted = useRef(false)

  // Calculate maximum points that can be applied based on cart total and all constraints
  const calculateMaxApplicablePoints = () => {
    if (!cart?.subtotal) return 0

    // Check minimum cart total requirement
    if (minCartTotal > 0 && cart.subtotal < minCartTotal) {
      return 0
    }

    // Calculate remaining cart total after coupon discounts (excluding reward points)
    const couponDiscountTotal =
      cart.discountTotal - (cart.rewardPointValue || 0)
    const remainingCartTotal = Math.max(0, cart.subtotal - couponDiscountTotal)

    // Convert remaining cart total to points (10 points = 1 INR)
    const maxPointsFromCartTotal = Math.floor(remainingCartTotal * 10)

    // Apply all constraints: available points, cart total, and max redeemable points
    let maxPoints = Math.min(customerRewardPoints, maxPointsFromCartTotal)

    // Apply max redeemable points constraint if set
    if (maxRedeemablePoints > 0) {
      maxPoints = Math.min(maxPoints, maxRedeemablePoints)
    }

    return maxPoints
  }

  const maxApplicablePoints = calculateMaxApplicablePoints()

  const {
    handleSubmit,
    reset,
    setError,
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
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
    onError: (error: any) => {
      setError("rewardPoints", {
        message:
          error.response?.data?.message || "Failed to apply reward points",
      })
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
      setError("rewardPoints", {
        message:
          error.response?.data?.message || "Failed to remove reward points",
      })
    },
  })

  // Auto-apply points when autoApplyPoints is true and conditions are met
  useEffect(() => {
    if (
      autoApplyPoints &&
      !autoApplyAttempted.current &&
      isRewardModuleEnabled &&
      !isRewardModuleLoading &&
      cart?.id &&
      customerRewardPoints > 0 &&
      maxApplicablePoints > 0 &&
      !cart.rewardPointsApplied // Don't auto-apply if points are already applied
    ) {
      autoApplyAttempted.current = true
      onLoading?.(true)

      // Apply the maximum possible points
      applyRewardPointsMutation.mutateAsync(maxApplicablePoints, {
        onSuccess: (updatedCart) => {},
        onError: () => {
          // Reset the flag if auto-apply fails so user can try manually
          autoApplyAttempted.current = false
        },
        onSettled: () => {
          onLoaded?.(true)
        },
      })
    }
  }, [
    autoApplyPoints,
    isRewardModuleEnabled,
    isRewardModuleLoading,
    cart?.id,
    cart?.rewardPointsApplied,
    customerRewardPoints,
    maxApplicablePoints,
    applyRewardPointsMutation,
    onLoading,
    onLoaded,
    setError,
  ])

  const onSubmit = async (data: RewardPointFormData) => {
    // Check if reward module is enabled
    if (isRewardModuleLoading) {
      toast.error("Loading reward module settings...")
      return
    }

    if (!isRewardModuleEnabled) {
      toast.error("Reward point redemption is currently disabled")
      return
    }

    // Use the consistent reward points value
    const availablePoints = customerRewardPoints

    console.log("Reward Points Form Debug:", {
      enteredPoints: data.rewardPoints,
      customerData: customer,
      availablePoints,
      customerRewardAccountPoints: customer?.rewardAccount?.points,
      hasRewardAccount: !!customer?.rewardAccount,
    })

    if (data.rewardPoints > availablePoints) {
      setError("rewardPoints", {
        message: `Not enough reward points available. You have ${availablePoints} points.`,
      })
      return
    }

    if (data.rewardPoints <= 0) {
      setError("rewardPoints", {
        message: "Please enter a valid number of points",
      })
      return
    }

    await applyRewardPointsMutation.mutateAsync(data.rewardPoints, {
      onSuccess: (updatedCart) => {
        reset()
        // Check if points were capped and show appropriate message
        const appliedPoints = updatedCart?.data?.data?.rewardPointsApplied || 0
        const appliedValue = updatedCart?.data?.data?.rewardPointValue || 0

        if (appliedPoints < data.rewardPoints) {
          toast.success(
            `Applied ${appliedPoints} points (₹${appliedValue}). Points were capped to cart total.`
          )
        } else {
          toast.success(
            `Applied ${data.rewardPoints} points (₹${appliedValue}) successfully!`
          )
        }
      },
    })
  }

  // Don't show the form if reward module is disabled or loading
  if (isRewardModuleLoading) {
    return (
      <div className='space-y-4'>
        <div className='flex items-center gap-2 animate-pulse'>
          <div className='h-4 w-32 bg-gray-200 rounded'></div>
        </div>
      </div>
    )
  }

  if (!isRewardModuleEnabled) {
    return (
      <div className='space-y-4'>
        <p className='text-sm text-gray-500'>
          Reward point redemption is currently disabled.
        </p>
      </div>
    )
  }

  return (
    <div className='space-y-4'>
      {/* Debug info - remove in production */}
      {/* {process.env.NODE_ENV === "development" && (
        <div className='text-xs text-gray-500 p-2 bg-gray-50 rounded'>
          Debug: Available Points: {customerRewardPoints} | Session Points:{" "}
          {customer?.rewardAccount?.points} | Applied:{" "}
          {cart?.rewardPointsApplied || 0}
        </div>
      )} */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex gap-2 items-center mb-3'
      >
        <TextInput
          type='number'
          min={0}
          control={control}
          name='rewardPoints'
          placeholder={`Enter Reward Points (Max: ${maxApplicablePoints})`}
          error={errors.rewardPoints?.message}
          className='flex-1'
        />
        <Button
          variant='default'
          radius='md'
          type='submit'
          loading={applyRewardPointsMutation.isPending}
          disabled={
            applyRewardPointsMutation.isPending || customerRewardPoints <= 0
          }
        >
          Apply
        </Button>
      </form>

      {maxApplicablePoints < customerRewardPoints && (
        <p className='text-xs text-gray-500 mb-2'>
          Maximum {maxApplicablePoints} points can be applied (limited by cart
          total)
        </p>
      )}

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

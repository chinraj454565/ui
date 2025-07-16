"use client"

import Image from "next/image"
import { cn } from "@/libs/cn"
import { useCart } from "@/modules/cart/providers/CartProvider"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { useMemo, type FC } from "react"

interface RewardPointsDisplayProps {
  amount: number
  className?: string
  checkMinCartTotal?: boolean
  showAdditionalForReward?: boolean
}

const RewardPointsDisplay: FC<RewardPointsDisplayProps> = ({
  amount,
  className,
  checkMinCartTotal = false,
  showAdditionalForReward = false,
}) => {
  const { cart } = useCart()

  const { data: moduleEnabled, isLoading: isModuleLoading } = useSetting({
    key: "rewarding_module_enable",
  })

  const { data: rewardPercentage, isLoading: isPercentageLoading } = useSetting(
    {
      key: "reward_product_purchase_reward_amount",
    }
  )

  const { data: minCartTotalSetting, isLoading: isMinCartTotalLoading } =
    useSetting({
      key: "rewarding_module_min_cart_total",
    })

  const isLoading =
    isModuleLoading ||
    isPercentageLoading ||
    (checkMinCartTotal && isMinCartTotalLoading)

  const rewardPoints = useMemo(() => {
    if (!amount || !rewardPercentage?.data?.data?.value) return 0
    const percent = Number(rewardPercentage.data.data.value) || 0
    return Math.ceil((amount / 100) * percent)
  }, [amount, rewardPercentage])

  const isModuleActive = moduleEnabled?.data?.data?.value === "true"

  const minCartTotal = useMemo(() => {
    if (!checkMinCartTotal || !minCartTotalSetting?.data?.data?.value) return 0
    return Number(minCartTotalSetting.data.data.value) || 0
  }, [checkMinCartTotal, minCartTotalSetting])

  const meetsMinCartTotal = useMemo(() => {
    if (!checkMinCartTotal) return true
    return minCartTotal === 0 || amount >= minCartTotal
  }, [checkMinCartTotal, minCartTotal, amount])

  if (isLoading) {
    return (
      <div className={cn("flex items-center gap-2 animate-pulse", className)}>
        <div className='h-4 w-12 bg-gray-200 rounded'></div>
        <div className='h-4 w-24 bg-gray-200 rounded'></div>
      </div>
    )
  }

  if (!isModuleActive || rewardPoints <= 0 || !meetsMinCartTotal) {
    if (isModuleActive && minCartTotal > 0 && showAdditionalForReward) {
      return (
        <p className={cn("text-sm text-gray-600", className)}>
          Add items worth ₹{minCartTotal - (cart?.subtotal || 0)} more to earn
          rewards
        </p>
      )
    }
    return null
  }

  return (
    <div>
      <span
        className={cn(
          "mt-3 inline-flex px-4 py-2 rounded-md bg-primaryLight text-primary text-sm font-medium items-center gap-2",
          className
        )}
      >
        <Image
          src='/images/svg/Vector.svg'
          alt='reward'
          width={16}
          height={16}
        />
        Get {rewardPoints} Rewards Points from this Purchase
      </span>
    </div>
  )
}

export default RewardPointsDisplay

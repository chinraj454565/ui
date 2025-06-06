"use client"

import { cn } from "@/libs/cn"
import { useCart } from "@/modules/cart/providers/CartProvider"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { useMemo, type FC } from "react"

interface RewardPointsDisplayProps {
  amount: number
  className?: string
  showLabel?: boolean
  labelText?: string | ((inRupee: string) => string)
  afterLabelText?: string | ((inRupee: string) => string)
  classNames?: {
    label?: string
    amount?: string
    afterLabel?: string
    additional?: string
  }
  checkMinCartTotal?: boolean
  showAdditionalForReward?: boolean
}

const RewardPointsDisplay: FC<RewardPointsDisplayProps> = ({
  amount,
  className,
  showLabel = true,
  labelText = "Earn",
  afterLabelText = "Reward Points",
  classNames = {},
  checkMinCartTotal = false,
  showAdditionalForReward = false,
}) => {
  const { data: moduleEnabled, isLoading: isModuleLoading } = useSetting({
    key: "rewarding_module_enable",
  })

  const { cart } = useCart()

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

  const inRupee = useMemo(() => {
    return `₹${Math.ceil(rewardPoints / 10)}`
  }, [rewardPoints])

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
        <div className='h-4 w-16 bg-gray-200 rounded'></div>
      </div>
    )
  }

  if (!isModuleActive || rewardPoints <= 0 || !meetsMinCartTotal) {
    return null
  }

  return (
    <p className={cn("", className)}>
      {showLabel && (
        <>
          <span className={cn("", classNames.label)}>
            {typeof labelText === "string" ? labelText : labelText(inRupee)}
          </span>{" "}
        </>
      )}
      <span className={cn("", classNames.amount)}>{rewardPoints}</span>{" "}
      {afterLabelText && (
        <span className={cn("", classNames.afterLabel)}>
          {typeof afterLabelText === "string"
            ? afterLabelText
            : afterLabelText(inRupee)}
        </span>
      )}
      {showAdditionalForReward &&
        cart?.subtotal &&
        cart?.subtotal < minCartTotal && (
          <span className={cn("", classNames.additional)}>
            Add more products worth {minCartTotal - (cart?.subtotal || 0)} to
            earn reward points
          </span>
        )}
    </p>
  )
}

export default RewardPointsDisplay

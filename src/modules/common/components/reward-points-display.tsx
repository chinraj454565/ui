"use client"

import useSetting from "@/modules/store-settings/queries/use-settings"
import { cn } from "@/libs/cn"
import { useMemo, type FC } from "react"

interface RewardPointsDisplayProps {
  amount: number
  className?: string
  showLabel?: boolean
  labelText?: string
}

const RewardPointsDisplay: FC<RewardPointsDisplayProps> = ({
  amount,
  className,
  showLabel = true,
  labelText = "Earn",
}) => {
  const { data: moduleEnabled, isLoading: isModuleLoading } = useSetting({
    key: "rewarding_module_enable",
  })

  const { data: rewardPercentage, isLoading: isPercentageLoading } = useSetting({
    key: "reward_product_purchase_reward_amount",
  })

  const isLoading = isModuleLoading || isPercentageLoading

  const rewardPoints = useMemo(() => {
    if (!amount || !rewardPercentage?.data?.data?.value) return 0
    const percent = Number(rewardPercentage.data.data.value) || 0
    return Math.floor((amount / 100) * percent)
  }, [amount, rewardPercentage])

  const isModuleActive = moduleEnabled?.data?.data?.value === "true"

  if (isLoading) {
    return (
      <div className={cn("flex items-center gap-2 animate-pulse", className)}>
        <div className="h-4 w-12 bg-gray-200 rounded"></div>
        <div className="h-4 w-16 bg-gray-200 rounded"></div>
      </div>
    )
  }

  if (!isModuleActive || rewardPoints <= 0) {
    return null
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {showLabel && (
        <span className="text-sm text-gray-600">
          {labelText}
        </span>
      )}
      <span className="text-sm font-medium text-green-600">
        {rewardPoints} points
      </span>
    </div>
  )
}

export default RewardPointsDisplay

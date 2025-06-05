"use client"

import { cn } from "@/libs/cn"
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
  }
}

const RewardPointsDisplay: FC<RewardPointsDisplayProps> = ({
  amount,
  className,
  showLabel = true,
  labelText = "Earn",
  afterLabelText = "Reward Points",
  classNames = {},
}) => {
  const { data: moduleEnabled, isLoading: isModuleLoading } = useSetting({
    key: "rewarding_module_enable",
  })

  const { data: rewardPercentage, isLoading: isPercentageLoading } = useSetting(
    {
      key: "reward_product_purchase_reward_amount",
    }
  )

  const isLoading = isModuleLoading || isPercentageLoading

  const rewardPoints = useMemo(() => {
    if (!amount || !rewardPercentage?.data?.data?.value) return 0
    const percent = Number(rewardPercentage.data.data.value) || 0
    return Math.floor((amount / 100) * percent)
  }, [amount, rewardPercentage])

  const inRupee = useMemo(() => {
    return `₹${Math.floor(rewardPoints / 10)}`
  }, [rewardPoints])

  const isModuleActive = moduleEnabled?.data?.data?.value === "true"

  if (isLoading) {
    return (
      <div className={cn("flex items-center gap-2 animate-pulse", className)}>
        <div className='h-4 w-12 bg-gray-200 rounded'></div>
        <div className='h-4 w-16 bg-gray-200 rounded'></div>
      </div>
    )
  }

  if (!isModuleActive || rewardPoints <= 0) {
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
    </p>
  )
}

export default RewardPointsDisplay

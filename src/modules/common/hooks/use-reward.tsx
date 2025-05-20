import useSetting from "@/modules/store-settings/queries/use-settings"
import { useMemo } from "react"

export const useReward = ({ amount }: { amount: number }) => {
  const { data: showRewardPoint, isLoading: isRewartPointLoading } = useSetting(
    {
      key: "reward_product_purchase_reward_amount",
    }
  )

  const rewardPercent = Number(showRewardPoint?.data?.data?.value) || 0
  const rewardPoint = useMemo(() => {
    if (!amount) return 0
    return Math.floor((amount / 100) * rewardPercent)
  }, [amount, rewardPercent])

  return {
    rewardPoint,
    isRewartPointLoading,
  }
}

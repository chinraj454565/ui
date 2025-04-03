"use client"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import { Card, Text } from "@mantine/core"
import type { FC } from "react"
import CustomerRewardTransactionsTable from "../tables/reward-transactions-log/table"

interface RewardTemplateProps {}

const RewardTemplate: FC<RewardTemplateProps> = ({}) => {
  const rewardPoints = useCustomerRewardPoints()
  return (
    <div>
      <Card withBorder shadow='sm' my='sm'>
        <Text fw={500}>Your Reward Balance</Text>
        <Text className='text-2xl font-medium'>
          {parseInt(rewardPoints.toString()) || 0} Points
        </Text>
      </Card>
      <CustomerRewardTransactionsTable />
    </div>
  )
}

export default RewardTemplate

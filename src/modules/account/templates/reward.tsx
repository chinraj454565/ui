"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { Card, Text } from "@mantine/core"
import type { FC } from "react"
import CustomerRewardTransactionsTable from "../tables/reward-transactions-log/table"

interface RewardTemplateProps {}

const RewardTemplate: FC<RewardTemplateProps> = ({}) => {
  const { customer } = useSession()
  return (
    <div>
      <Card withBorder shadow='sm' my='sm'>
        <Text fw={500}>Your Reward Balance</Text>
        <Text className='text-2xl font-medium'>
          {customer?.rewardAccount?.points || 0} Points
        </Text>
      </Card>
      <CustomerRewardTransactionsTable />
    </div>
  )
}

export default RewardTemplate

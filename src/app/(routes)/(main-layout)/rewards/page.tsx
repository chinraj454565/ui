"use client"
import TrendingPicks from "@/modules/landing/sections/trending-picks"
import { Card, Divider, Title } from "@mantine/core"
import type { FC } from "react"

interface RewardInfoPageProps {}

const RewardInfoPage: FC<RewardInfoPageProps> = () => {
  return (
    <div className='space-y-10'>
      <Card withBorder>
        <div>
          <Title order={2}>Rewards Bazaar</Title>
          <p className='text-sm'>
            Use your points to redeem items, samples, and more.
          </p>
        </div>
        <div>
          <div>
            <p>You&apos;re an</p>
            <p className='text-lg'>INSIDER</p>
          </div>
        </div>
      </Card>
      <TrendingPicks title='New to Rewards' />
      <Divider />
      <TrendingPicks title='100 Points' />
      <Divider />
      <TrendingPicks title='250-499 Points' />
      <Divider />
      <TrendingPicks title='500-749 Points' />
      <Divider />
      <TrendingPicks title='750-2999 Points' />
      <Divider />
      <TrendingPicks title='3000-4999 Points' />
    </div>
  )
}

export default RewardInfoPage

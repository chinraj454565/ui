"use client"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import TrendingPicks from "@/modules/landing/sections/trending-picks"
import { ActionIcon, Card, Divider } from "@mantine/core"
import type { FC } from "react"
import { CiBarcode } from "react-icons/ci"

interface RewardTemplateProps {}

const RewardTemplate: FC<RewardTemplateProps> = () => {
  const rewardPoints = useCustomerRewardPoints()
  return (
    <>
      <div className='space-y-10 container '>
        <Card withBorder className=' bg-rewards p-0'>
          <div className=''>
            <div className='p-4 flex flex-col lg:flex-row lg:justify-between gap-4'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-lg md:text-3xl font-bold'>
                    Rewards Bazaar
                  </p>
                  <p className='md:text-sm text-xs'>
                    Use your points to redeem items, samples, and more.
                  </p>
                </div>
                <ActionIcon
                  size='lg'
                  className='lg:hidden'
                  variant='subtle'
                  color='black'
                >
                  <CiBarcode size='24' />
                </ActionIcon>
              </div>
              <div className='flex flex-col lg:flex-row gap-4 lg:items-center'>
                <div className='grid grid-cols-2 gap-4 lg:border-r mr-2'>
                  <div>
                    <p className='text-xs md:text-sm'>You&apos;re an</p>
                    <p className='lg:text-4xl text-3xl font-serif font-light'>
                      INSIDER
                    </p>
                  </div>
                  <div>
                    <p className='text-xs md:text-sm'>Your Points</p>
                    <p className='lg:text-4xl text-3xl  font-semibold'>
                      {rewardPoints}
                    </p>
                  </div>
                </div>

                <div>
                  <p className='text-xs'>Get rewards on every purchases.</p>
                </div>
              </div>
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
    </>
  )
}

export default RewardTemplate

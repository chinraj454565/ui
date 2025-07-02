"use client"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import { ActionIcon, Card } from "@mantine/core"
import type { FC } from "react"
import { CiBarcode } from "react-icons/ci"
import RewardProductSection from "../components/reward-product-section"
import { useStoreSetting } from "@/providers/store-setting-provider"


interface RewardTemplateProps {}

const RewardTemplate: FC<RewardTemplateProps> = () => {
  const rewardPoints = useCustomerRewardPoints()
 const { title } = useStoreSetting()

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
                    Get rewards on each purchase & use across all products on
                    {title}!
                  </p>
                </div>
                <ActionIcon
                  size='lg'
                  className='lg:hidden'
                  variant='subtle'
                  color='black'
                >
                  {/* <CiBarcode size='24' /> */}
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
                      {Math.floor(rewardPoints)}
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

        {/* Replace one of the sections with our new RewardProductSection component */}
        <RewardProductSection
          title='100 to 199 rewards on purchase'
          minPoint={100}
          maxPoint={199}
        />
        <RewardProductSection
          title='200 to 499 rewards on purchase'
          minPoint={200}
          maxPoint={499}
        />

        <RewardProductSection title='500+ rewards on purchase' minPoint={500} />
      </div>
    </>
  )
}

export default RewardTemplate

"use client"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import { Card, Text } from "@mantine/core"
import type { FC } from "react"
import CustomerRewardTransactionsTable from "../tables/reward-transactions-log/table"
import { RewardBazaar } from "../components/rewards/reward-bazaar"
import HandPickedForYouSection from "../components/rewards/hand-picked-section"
import MoreYouSaveSection from "@/modules/account/components/rewards/save-section"

interface RewardTemplateProps {}

const RewardTemplate: FC<RewardTemplateProps> = ({}) => {
  const rewardPoints = useCustomerRewardPoints()

  return (
    <div className='px-1  md:px-6 '>
      {/* max-width wrapper */}
      <div className='mx-auto w-full px-0 '>
        <div className='bg-[#F6E4E8] text-[#861C27] text-sm rounded-xl px-4 py-2'>
          Earn points on every purchase, redeem them for discounts
        </div>

        <RewardBazaar />

        <div className='overflow-x-auto'>
          <CustomerRewardTransactionsTable />
        </div>

        {/* <section className='py-4'>
          <h2 className='text-xl font-semibold mb-4'>
            Discover our special offers
          </h2>

          <div className='border rounded-lg p-4 space-y-4 max-w-md'>
            <div className='border-gray-400 p-3 rounded text-xl font-semibold'>
              %
            </div>

            <div className='!m-0 border-gray-400 p-3 rounded'>
              <div className='font-semibold text-sm'>Buy 2, Get 1 Free</div>
              <p className='text-gray-500 text-sm'>
                When you add 3 eligible items to your cart, the lowest-priced
                item automatically becomes free.
              </p>
            </div>
          </div>
        </section> */}

        {/* <MoreYouSaveSection /> */}
        {/* <HandPickedForYouSection /> */}
      </div>
    </div>
  )
}

export default RewardTemplate

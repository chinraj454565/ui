import RewardTemplate from "@/modules/account/templates/reward"
import type { FC } from "react"

interface RewardPageProps {}

const RewardPage: FC<RewardPageProps> = ({}) => {
  return (
    <div>
      <h1 className='md:text-2xl text-xl font-bold pb-5 border-b-4 border-black'>
        Rewards
      </h1>
      <RewardTemplate />
    </div>
  )
}

export default RewardPage

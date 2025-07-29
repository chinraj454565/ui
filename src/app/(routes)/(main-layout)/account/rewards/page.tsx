import RewardTemplate from "@/modules/account/templates/reward"
import type { FC } from "react"

interface RewardPageProps {}

const RewardPage: FC<RewardPageProps> = ({}) => {
  return (
    <div>
      <h1 className='md:text-2xl text-xl font-bold pb-5 '>Rewards</h1>
      <RewardTemplate />
    </div>
  )
}

export default RewardPage

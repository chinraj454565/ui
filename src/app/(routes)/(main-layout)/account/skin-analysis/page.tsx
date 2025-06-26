import SkinAnalysisHistoryTemplate from "@/modules/account/templates/skinAnalysis"
import type { FC } from "react"

interface UserSkinAnalysisPageProps {}

const UserSkinAnalysisPage: FC<UserSkinAnalysisPageProps> = ({}) => {
  return (
    <div>
      <h1 className='md:text-2xl text-xl font-bold pb-5 border-b-4 border-black'>
        Skin Analysis
      </h1>
      <SkinAnalysisHistoryTemplate />
    </div>
  )
}

export default UserSkinAnalysisPage

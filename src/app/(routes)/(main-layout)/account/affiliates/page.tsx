import AffiliateDashboardTemplate from "@/modules/affiliate/templates/dashboard"
import type { Metadata } from "next"
import type { FC } from "react"

export const metadata: Metadata = {
  title: "Affiliate Dashboard | Beauty Barn",
  description: "Manage your affiliate links, track performance, and view your earnings.",
}

interface AffiliatesPageProps {}

const AffiliatesPage: FC<AffiliatesPageProps> = ({}) => {
  return (
    <div>
      <h1 className="md:text-2xl text-xl font-bold pb-5">Affiliate Dashboard</h1>
      <AffiliateDashboardTemplate />
    </div>
  )
}

export default AffiliatesPage

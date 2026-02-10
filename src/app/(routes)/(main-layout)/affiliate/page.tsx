import AffiliateRegisterTemplate from "@/modules/affiliate/templates/register"
import type { Metadata } from "next"
import type { FC } from "react"

export const metadata: Metadata = {
  title: "Become an Affiliate | Beauty Barn",
  description:
    "Join the Beauty Barn affiliate program and earn commissions by promoting authentic Korean beauty products.",
}

interface AffiliatePageProps {}

const AffiliatePage: FC<AffiliatePageProps> = ({}) => {
  return (
    <div className="container py-10">
      <AffiliateRegisterTemplate />
    </div>
  )
}

export default AffiliatePage

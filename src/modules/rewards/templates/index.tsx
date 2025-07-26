"use client"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import { ActionIcon, Card } from "@mantine/core"
import type { FC } from "react"
import { CiBarcode } from "react-icons/ci"
import { useStoreSetting } from "@/providers/store-setting-provider"
import LoginSection from "../components/login"
import RewardBannerSection from "../components/reward-banner"
import HowToEarnPoints from "../components/earn-points"
import RewardProductSection from "../components/reward-product-section"
import RewardInfoBanner from "../components/reward-info-banner"
import RewardFaqAccordion from "../components/faq-section"

interface RewardTemplateProps {}

const RewardTemplate: FC<RewardTemplateProps> = () => {
  return (
    <>
      <div className='space-y-10'>
        <LoginSection />
        <RewardBannerSection />
        <HowToEarnPoints />
        <RewardProductSection />
        <RewardInfoBanner />
        <RewardFaqAccordion />
      </div>
    </>
  )
}

export default RewardTemplate

import Footer from "@/components/layouts/footer/footer"
import FooterNavbar from "@/components/layouts/footer/footer-navbar"
import LowerNavbar from "@/components/layouts/navbar/lower-navbar"
import Navbar from "@/components/layouts/navbar/navbar"
import TopHeader from "@/components/layouts/navbar/top-header"
import FeaturesSection from "@/modules/landing/sections/features-section"
import SubscriptionSection from "@/modules/old-landing/sections/subscription-section"
import type { FC } from "react"

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <>
      <TopHeader />
      {/* <HeaderSocialBar /> */}
      <Navbar />
      <LowerNavbar />
      <div className='mt-[6px]'>{children}</div>
      <FeaturesSection />
      <SubscriptionSection />

      <Footer />
      {/* <FooterNavbar /> */}
    </>
  )
}

export default MainLayout

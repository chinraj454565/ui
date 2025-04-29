import Feedback from "@/components/layouts/footer/feedback"
import Footer from "@/components/layouts/footer/footer"
import FooterNavbar from "@/components/layouts/footer/footer-navbar"
import LowerNavbar from "@/components/layouts/navbar/lower-navbar"
import Navbar from "@/components/layouts/navbar/navbar"
import HeaderSocialBar from "@/components/layouts/navbar/socialMedia-header"
import TopHeader from "@/components/layouts/navbar/top-header"
import SubscriptionSection from "@/modules/landing/sections/subscription-section"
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
      <div className='mt-4 md:mt-0'>{children}</div>
      <SubscriptionSection />
      <Feedback />

      <Footer />
      <FooterNavbar />
    </>
  )
}

export default MainLayout

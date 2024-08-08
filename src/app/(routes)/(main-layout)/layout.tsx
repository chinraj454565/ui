import Feedback from "@/components/layouts/footer/feedback"
import Footer from "@/components/layouts/footer/footer"
import FooterNavbar from "@/components/layouts/footer/footer-navbar"
import LowerNavbar from "@/components/layouts/navbar/lower-navbar"
import Navbar from "@/components/layouts/navbar/navbar"
import TopHeader from "@/components/layouts/navbar/top-header"
import type { FC } from "react"

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <>
      <TopHeader />
      <Navbar />
      <LowerNavbar />
      <div className='mt-4 md:mt-0'>{children}</div>
      <Feedback />
      <Footer />
      <FooterNavbar />
    </>
  )
}

export default MainLayout

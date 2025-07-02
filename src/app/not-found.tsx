import Feedback from "@/components/layouts/footer/feedback"
import FooterNavbar from "@/components/layouts/footer/footer-navbar"
import Footer from "@/components/layouts/footer/footer-old"
import LowerNavbar from "@/components/layouts/navbar/lower-navbar"
import Navbar from "@/components/layouts/navbar/navbar"
import TopHeader from "@/components/layouts/navbar/top-header"
import SubscriptionSection from "@/modules/old-landing/sections/subscription-section"
import Link from "next/link"

export default function NotFound() {
  return (
    <>
      <TopHeader />
      {/* <HeaderSocialBar /> */}
      <Navbar />
      <LowerNavbar />
      <div className='flex flex-col items-center justify-center min-h-[50vh] py-16 text-center'>
        <h1 className='text-2xl font-semibold text-gray-700 mb-4'>
          This page is not available right now.
        </h1>
        <Link
          href='/'
          className='bg-[#D93C7F] text-white px-6 py-2 rounded-md text-sm hover:bg-[#d6336c]
'
        >
          Go to Homepage
        </Link>
      </div>

      <SubscriptionSection />
      <Feedback />

      <Footer />
      <FooterNavbar />
    </>
  )
}

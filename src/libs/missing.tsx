"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Loader } from "@mantine/core"

import Feedback from "@/components/layouts/footer/feedback"
import FooterNavbar from "@/components/layouts/footer/footer-navbar"
import Footer from "@/components/layouts/footer/footer-old"
import LowerNavbar from "@/components/layouts/navbar/lower-navbar"
import Navbar from "@/components/layouts/navbar/navbar"
import TopHeader from "@/components/layouts/navbar/top-header"
import SubscriptionSection from "@/modules/old-landing/sections/subscription-section"
import Link from "next/link"
import { kyApi } from "@/api/ky-api"
import FeaturesSection from "@/modules/landing/sections/features-section"

// const ignoredPaths = [
//   "/favicon.ico",
//   "/robots.txt",
//   "/sitemap.xml",
//   "/manifest.json",
//   "/apple-touch-icon.png",
//   "/_next",
//   "/.well-known",
//   "/api",
// ]

// function shouldIgnore(pathname: string) {
//   return ignoredPaths.some((prefix) => pathname.startsWith(prefix))
// }

export default function Missing() {
  const [path, setPath] = useState<string | null>(null)

  useEffect(() => {
    setPath(window.location.pathname)
  }, [])
  const router = useRouter()
  const [checkingRedirect, setCheckingRedirect] = useState(true)

  useEffect(() => {
    const checkRedirection = async () => {
      if (!path) {
        setCheckingRedirect(false)
        return
      }

      try {
        const res = await kyApi.redirection.getByPath(path)

        const target = res?.data?.redirectTo

        if (target && target !== path) {
          const normalizedTarget =
            target.startsWith("/") || target.startsWith("http")
              ? target
              : `/${target}`

          router.replace(normalizedTarget)
          return
        }
      } catch (error) {
        console.error("Redirection check failed:", error)
      } finally {
        setCheckingRedirect(false)
      }
    }

    checkRedirection()
  }, [path, router])

  if (checkingRedirect) {
    return (
      <div className='flex items-center justify-center py-32'>
        <Loader />
      </div>
    )
  }

  return (
    <>
      <TopHeader />
      <Navbar />
      <LowerNavbar />
      <div className='flex flex-col items-center justify-center min-h-[50vh] py-16 text-center'>
        <h1 className='text-2xl font-semibold text-gray-700 mb-4'>
          This page is not available right now.
        </h1>
        <Link
          href='/'
          className='bg-primary text-white px-6 py-2 rounded-md text-sm hover:bg-secondary'
        >
          Go to Homepage
        </Link>
      </div>
      <FeaturesSection />
      <SubscriptionSection />
      <Feedback />
      <Footer />
      <FooterNavbar />
    </>
  )
}

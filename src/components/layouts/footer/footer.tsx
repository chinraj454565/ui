"use client"
import OImage from "@/modules/common/components/o-image"
import { useStoreSetting } from "@/providers/store-setting-provider"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaFacebookSquare, FaInstagram, FaYoutube } from "react-icons/fa"
import { RiTwitterXLine } from "react-icons/ri"

interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  const { logo, title, description } = useStoreSetting()

  return (
    <div className='bg-[#F3F3F3] text-black' id='footer'>
      <div className='container px-4 py-8'>
        {/* Main Footer Content */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12'>
          {/* Left Section - Logo, Description, Social Links, App Downloads */}
          <div className='lg:col-span-4 space-y-6'>
            {/* Logo and Brand Description */}
            <div className='space-y-4'>
              <div className='w-48'>
                <OImage
                  src={logo}
                  alt={title || "Beauty Barn"}
                  width={200}
                  height={80}
                  className='w-full h-auto object-contain'
                />
              </div>
              <p className='text-sm font-medium leading-relaxed'>
                {description || "The #1 Korean Skincare Destination in India"}
              </p>
            </div>

            {/* Social Links */}
            <div className='space-y-3'>
              <div className='flex gap-4'>
                <Link
                  href='https://www.instagram.com/beautybarnindia/#'
                  target='_blank'
                  aria-label='Follow us on Instagram'
                  className=' hover:text-pink-600 transition-colors'
                >
                  <FaInstagram className='w-6 h-6' />
                </Link>
                <Link
                  href='https://www.facebook.com/beautybarnindia'
                  target='_blank'
                  aria-label='Follow us on Facebook'
                  className=' hover:text-blue-600 transition-colors'
                >
                  <FaFacebookSquare className='w-6 h-6' />
                </Link>
                <Link
                  href='http://x.com/beautybarnindia'
                  target='_blank'
                  aria-label='Follow us on X'
                  className=' hover:text-gray-900 transition-colors'
                >
                  <RiTwitterXLine className='w-6 h-6' />
                </Link>
                <Link
                  href='https://www.youtube.com/beautybarnindia'
                  target='_blank'
                  aria-label='Follow us on YouTube'
                  className=' hover:text-red-600 transition-colors'
                >
                  <FaYoutube className='w-6 h-6' />
                </Link>
              </div>
            </div>

            {/* App Downloads */}
            <div className='space-y-3'>
              <h4 className='text-xs font-semibold '>Now on Android & iOS</h4>
              <div className='flex flex-col sm:flex-row gap-3'>
                <Link
                  target='_blank'
                  href='https://apps.apple.com/in/app/beauty-barn-korean-skincare/id1598317441'
                  className='hover:opacity-80 transition-opacity'
                >
                  <Image
                    src='https://www.sephora.com/img/ufe/badge-app-store.svg'
                    alt='Download on App Store'
                    width={120}
                    height={40}
                    className='h-10 w-auto'
                  />
                </Link>
                <Link
                  href='https://play.google.com/store/apps/details?id=com.beautybarn.mobile&hl=en'
                  target='_blank'
                  className='hover:opacity-80 transition-opacity'
                >
                  <Image
                    src='https://www.sephora.com/img/ufe/badge-google-play.svg'
                    alt='Get it on Google Play'
                    width={135}
                    height={40}
                    className='h-10 w-auto'
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Middle Section - Links in Two Columns */}
          <div className='lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8'>
            {/* About Column */}
            <div className='space-y-4'>
              <h4 className='text font-semibold'>About</h4>
              <ul className='space-y-2'>
                <li>
                  <Link
                    href='/about-us'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    Who are we
                  </Link>
                </li>
                <li>
                  <Link
                    href='/values'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    Conscious Beauty
                  </Link>
                </li>
                <li>
                  <Link
                    href='/affiliate'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    Become an Affiliate
                  </Link>
                </li>
                <li>
                  <Link
                    href='https://blog.beautybarn.in/'
                    target='_blank'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href='/consult'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    Ask Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Care Column */}
            <div className='space-y-4'>
              <h4 className='font-semibold '>Customer Care</h4>
              <ul className='space-y-2'>
                <li>
                  <Link
                    href='/account/info'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    My Account
                  </Link>
                </li>
                <li>
                  <Link
                    href='/shipping'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    Track Shipment
                  </Link>
                </li>
                <li>
                  <Link
                    href='/faq'
                    className='text-sm text-black font-medium hover:text-gray-900 transition-colors'
                  >
                    FAQ&apos;s
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Section - Contact Information */}
          <div className='lg:col-span-3 space-y-4'>
            <h4 className='font-semibold '>Contact us</h4>
            <div className='space-y-3'>
              <div>
                <p className='text-sm text-black font-medium'>
                  Customer Care:
                  <a
                    href='tel:+916009437477'
                    className='text-gray-900 hover:underline ml-1'
                  >
                    +916009437477
                  </a>
                </p>
              </div>
              <div>
                <p className='text-sm text-black font-medium'>
                  Customer Care:
                  <a
                    href='tel:+916909812516'
                    className='text-gray-900 hover:underline ml-1'
                  >
                    +916909812516
                  </a>
                </p>
              </div>
              <div>
                <p className='text-sm text-black font-medium'>
                  Business Hours:
                  <span className='text-gray-900 ml-1'>09.30 AM - 5.30 PM</span>
                </p>
              </div>
              <div>
                <p className='text-sm text-black font-medium'>
                  Email Address:
                  <a
                    href='mailto:care@beautybarn.in'
                    className='text-gray-900 hover:underline ml-1'
                  >
                    care@beautybarn.in
                  </a>
                </p>
              </div>
              <div>
                <p className='text-sm text-black font-medium'>
                  For wholesale orders email us at
                  <a
                    href='mailto:wholesale@beautybarn.in'
                    className='text-gray-900 hover:underline ml-1'
                  >
                    wholesale@beautybarn.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright and Legal Links */}
        <div className='mt-8 pt-6 border-t border-gray-300'>
          <div className='space-y-4'>
            {/* Copyright */}
            <div className='text-center lg:text-left'>
              <p className='text-xs text-gray-500'>
                &copy; {new Date().getFullYear()} Beauty Barn. All Rights
                Reserved
              </p>
            </div>

            {/* Legal Links */}
            <div className='flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-6'>
              <Link
                href='/terms-and-conditions'
                className='text-xs text-gray-500 hover:text-gray-700 transition-colors'
              >
                Terms & Conditions
              </Link>
              <Link
                href='/shipping'
                className='text-xs text-gray-500 hover:text-gray-700 transition-colors'
              >
                Shipping
              </Link>
              <Link
                href='/return-and-exchange'
                className='text-xs text-gray-500 hover:text-gray-700 transition-colors'
              >
                Exchange & Refund Policy
              </Link>
              <Link
                href='/privacy-policy'
                className='text-xs text-gray-500 hover:text-gray-700 transition-colors'
              >
                Privacy Policy
              </Link>
              <Link
                href='/rewards'
                className='text-xs text-gray-500 hover:text-gray-700 transition-colors'
              >
                Rewards Policy
              </Link>
              <Link
                href='/promotions-policy'
                className='text-xs text-gray-500 hover:text-gray-700 transition-colors'
              >
                Promotions Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Padding for Fixed Navigation */}
      <div className='pb-14 md:pb-0'></div>
    </div>
  )
}

export default Footer

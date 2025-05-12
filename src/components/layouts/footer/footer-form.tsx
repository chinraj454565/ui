"use client"
import { cn } from "@/libs/cn"
import SignedIn from "@/modules/auth/components/signed-in"
import SignedOut from "@/modules/auth/components/signed-out"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import SocialLinks from "./social-links"
import { FaCalendarAlt } from "react-icons/fa"
import { FaClock } from "react-icons/fa6"

interface FooterFormProps {}

const FooterForm: FC<FooterFormProps> = () => {
  return (
    <div className='border-b border-gray-600'>
      {/* <div className={cn("flex  justify-between py-7", {})}>
        <h3 className='text-2xl font-serif text-primary  '>
          <SignedOut>
            We belong to <br />
            something beautiful
          </SignedOut>
          <SignedIn>
            {({ customer }) => (
              <>
                {customer?.firstName}, You belong to <br />
                something beautiful
              </>
            )}
          </SignedIn>
        </h3>
      </div> */}
      <div className='text-xs text-gray-800 space-y-2 pt-7 pb-7 '>
        <div className='flex items-center gap-2  '>
          <FaClock className='text-primary ' />
          <span className='text-white text-xs'>
            <strong>Business Hours:</strong> 09.30 AM - 5:30 PM
          </span>
        </div>
        <div className='flex items-center gap-2 mt-4 text-xs'>
          <FaCalendarAlt className='text-primary mt-1' />
          <span className='text-white'>
            <strong>Days Open:</strong> Monday to Saturday
          </span>
        </div>
        <p className='italic text-gray-500 text-xs max-w-md pt-4 '>
          Please note, there may be delays in responses outside of normal
          business hours, weekends and public holidays
        </p>
      </div>
      <div className=' hidden lg:block border-gray-600 pb-6'>
        <div className={cn("flex  justify-between pt-5 pb-3", {})}>
          <h3 className='text-xs text-primary font-semibold  '>
            Download the Beauty Barn App
          </h3>
        </div>
        <div className='flex gap-4'>
          <Link
            target='_blank'
            href='https://apps.apple.com/in/app/beauty-barn-korean-skincare/id1598317441'
          >
            <Image
              src='https://www.sephora.com/img/ufe/badge-app-store.svg'
              alt='app-store'
              width={120}
              height={100}
            />
          </Link>
          <Link
            href='https://play.google.com/store/apps/details?id=com.beautybarn.mobile&hl=en'
            target='_blank'
          >
            <Image
              src='https://www.sephora.com/img/ufe/badge-google-play.svg'
              alt='app-store'
              width={135}
              height={100}
            />
          </Link>
        </div>
      </div>
      {/* <form action='' className='mt-auto'>
        <label className=' font-semibold text-sm mb-4'>
          Sign up for Beauty Barn text updates
        </label>
        <div className='max-w-xs gap-3 flex mt-4'>
          <TextInput
            type='text'
            className='flex-1'
            placeholder='Mobile Phone Number'
          />
          <Button color='pink' radius='xl' variant='outline'>
            Sign Up
          </Button>
        </div>
      </form> */}
      {/* <form action='' className='mt-10'>
        <label className=' font-semibold text-sm mb-4'>
          Sign up for Beauty Barn Emails
        </label>
        <div className='max-w-xs gap-3 flex mt-4'>
          <TextInput
            type='text'
            className='flex-1'
            placeholder='Email Address'
          />
          <Button color='pink' radius='xl' variant='outline'>
            Sign Up
          </Button>
        </div>
      </form> */}
      <div className='flex lg:hidden'>
        <SocialLinks />
      </div>
    </div>
  )
}

export default FooterForm

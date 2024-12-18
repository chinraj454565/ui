"use client"
import { cn } from "@/libs/cn"
import SignedIn from "@/modules/auth/components/signed-in"
import SignedOut from "@/modules/auth/components/signed-out"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import SocialLinks from "./social-links"

interface FooterFormProps {}

const FooterForm: FC<FooterFormProps> = () => {
  return (
    <div className='border-b border-gray-600'>
      <div className={cn("flex  justify-between py-7", {})}>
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
      </div>
      <div className=' hidden lg:block border-gray-600 pb-6'>
        <div className={cn("flex  justify-between pt-7 pb-3", {})}>
          <h3 className='text-sm text-primary font-semibold  '>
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

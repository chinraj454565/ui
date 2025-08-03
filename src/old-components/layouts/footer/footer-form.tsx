import { cn } from "@/libs/cn"
import SignedIn from "@/modules/auth/components/signed-in"
import SignedOut from "@/modules/auth/components/signed-out"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import SocialLinks from "./social-links"
import { FaCalendarAlt } from "react-icons/fa"
import { FaClock } from "react-icons/fa6"
import { kyApi } from "@/api/ky-api"

const FooterForm = async () => {
  const storeSettings = await kyApi.storeSetting.storeSettings()
  const storeTitle: string =
    typeof storeSettings.data?.find((s) => s.key === "title")?.value ===
    "string"
      ? (storeSettings.data.find((s) => s.key === "title")!.value as string)
      : ""


  return (
    <div className='border-b border-gray-600'>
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
            Download the {storeTitle} App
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

      <div className='flex lg:hidden'>
        <SocialLinks />
      </div>
    </div>
  )
}

export default FooterForm

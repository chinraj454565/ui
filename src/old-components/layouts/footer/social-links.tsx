import Link from "next/link"
import type { FC } from "react"
import {
  FaFacebookSquare,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa"
import { PiSnapchatLogo, PiTiktokLogoFill } from "react-icons/pi"
import { RiTwitterXLine } from "react-icons/ri"

interface SocialLinksProps {}

const SocialLinks: FC<SocialLinksProps> = () => {
  return (
    <div className='mb-6 flex gap-4 my-7'>
      <Link href='https://www.instagram.com/beautybarnindia/#' target='_blank'>
        <FaInstagram className='text-white hover:text-primary w-7 h-7' />
      </Link>
      <Link href='https://www.facebook.com/beautybarnindia' target='_blank'>
        <FaFacebookSquare className='text-white hover:text-primary w-7 h-7' />
      </Link>
      <Link href='http://x.com/beautybarnindia' target='_blank'>
        <RiTwitterXLine className='text-white hover:text-primary w-7 h-7' />
      </Link>
      <Link href='https://www.youtube.com/beautybarnindia' target='_blank'>
        <FaYoutube className='text-white hover:text-primary w-7 h-7' />
      </Link>
      {/* <Link href='https://www.pinterest.com' target='_blank'>
        <FaPinterestP className='text-white hover:text-primary w-7 h-7' />
      </Link>
      <Link href='https://www.snapchat.com' target='_blank'>
        <PiSnapchatLogo className='text-white hover:text-primary w-7 h-7' />
      </Link>
      <Link href='https://www.tiktok.com' target='_blank'>
        <PiTiktokLogoFill className='text-white hover:text-primary w-7 h-7' />
      </Link> */}
    </div>
  )
}

export default SocialLinks

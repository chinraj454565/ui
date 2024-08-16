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
      <Link href='/'>
        <FaInstagram className='text-black hover:text-primary w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaFacebookSquare className='text-black hover:text-primary w-7 h-7' />
      </Link>
      <Link href='/'>
        <RiTwitterXLine className='text-black hover:text-primary w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaYoutube className='text-black hover:text-primary w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaPinterestP className='text-black hover:text-primary w-7 h-7' />
      </Link>
      <Link href='/'>
        <PiSnapchatLogo className='text-black hover:text-primary w-7 h-7' />
      </Link>
      <Link href='/'>
        <PiTiktokLogoFill className='text-black hover:text-primary w-7 h-7' />
      </Link>
    </div>
  )
}

export default SocialLinks

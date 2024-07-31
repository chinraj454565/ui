import Link from "next/link"
import type { FC } from "react"
import {
  FaFacebookSquare,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa"
import { PiSnapchatLogo, PiTiktokLogoFill } from "react-icons/pi"

interface SocialLinksProps {}

const SocialLinks: FC<SocialLinksProps> = () => {
  return (
    <div className='mb-6 flex gap-4 my-7'>
      <Link href='/'>
        <FaInstagram className='text-black w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaFacebookSquare className='text-black w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaTwitter className='text-black w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaYoutube className='text-black w-7 h-7' />
      </Link>
      <Link href='/'>
        <FaPinterestP className='text-black w-7 h-7' />
      </Link>
      <Link href='/'>
        <PiSnapchatLogo className='text-black w-7 h-7' />
      </Link>
      <Link href='/'>
        <PiTiktokLogoFill className='text-black w-7 h-7' />
      </Link>
    </div>
  )
}

export default SocialLinks

import Link from "next/link"
import { FC } from "react"
import {
  FaFacebookSquare,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
} from "react-icons/fa"
import { RiTwitterXLine } from "react-icons/ri"

const HeaderSocialBar: FC = () => {
  return (
    <div className='w-full bg-black text-white px-4 py-2 flex justify-between items-center text-sm'>
      {/* Left side - Social Icons */}
      <div className='flex gap-4 items-center'>
        <Link
          href='https://www.instagram.com/beautybarnindia/#'
          target='_blank'
        >
          <FaInstagram className='hover:text-primary w-4 h-4' />
        </Link>
        <Link href='https://www.facebook.com/beautybarnindia' target='_blank'>
          <FaFacebookSquare className='hover:text-primary w-4 h-4' />
        </Link>
        <Link href='http://x.com/beautybarnindia' target='_blank'>
          <RiTwitterXLine className='hover:text-primary w-4 h-4' />
        </Link>
        <Link href='https://www.youtube.com/beautybarnindia' target='_blank'>
          <FaYoutube className='hover:text-primary w-4 h-4' />
        </Link>
        <div className='flex items-center gap-2 text-white text-sm'>
          <a
            href='tel:+916009437477'
            className='flex items-center gap-2 hover:text-primary cursor-pointer'
          >
            <FaPhoneAlt className='w-4 h-4 transition-colors duration-200' />
            +91 6009437477
          </a>
        </div>
      </div>
    </div>
  )
}

export default HeaderSocialBar

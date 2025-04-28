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
    <div
      className='w-full px-4 py-2 flex justify-between items-center text-sm'
      style={{ backgroundColor: "#F1EFEC" }} // <-- light background color
    >
      {/* Left side - Social Icons */}
      <div className='flex gap-4 items-center'>
        <Link
          href='https://www.instagram.com/beautybarnindia/#'
          target='_blank'
        >
          <FaInstagram className='text-primary hover:text-black w-5 h-5 transition-colors duration-200' />
        </Link>
        <Link href='https://www.facebook.com/beautybarnindia' target='_blank'>
          <FaFacebookSquare className='text-primary hover:text-black w-5 h-5 transition-colors duration-200' />
        </Link>
        <Link href='http://x.com/beautybarnindia' target='_blank'>
          <RiTwitterXLine className='text-primary hover:text-black w-5 h-5 transition-colors duration-200' />
        </Link>
        <Link href='https://www.youtube.com/beautybarnindia' target='_blank'>
          <FaYoutube className='text-primary hover:text-black w-5 h-5 transition-colors duration-200' />
        </Link>

        <div className='flex items-center gap-2 text-primary text-sm'>
          <a
            href='tel:+916009437477'
            className='flex items-center gap-2 hover:text-black cursor-pointer transition-colors duration-200'
          >
            <FaPhoneAlt className='w-5 h-5' />
            +91 6009437477
          </a>
        </div>
      </div>
    </div>
  )
}

export default HeaderSocialBar

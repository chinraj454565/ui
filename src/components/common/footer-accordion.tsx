"use client"

import { cn } from "@/libs/cn"
import { useState, type FC } from "react"
import { FiChevronDown } from "react-icons/fi"

interface FooterAccordionProps {
  title: string
  links: {
    title: string
    href: string
  }[]
}

const FooterAccordion: FC<FooterAccordionProps> = ({ title, links }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className='border-b border-gray-600'>
      <div
        className={cn("flex  justify-between pt-7", {
          "pb-5": isOpen,
          "pb-7": !isOpen,
        })}
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className='text-sm text-primary font-semibold '>{title}</h3>
        <button className='lg:hidden'>
          <FiChevronDown />
        </button>
      </div>

      <div
        className={cn("flex flex-col text-sm gap-2 pb-5", {
          "hidden lg:flex": !isOpen,
        })}
      >
        {links.map((link) => (
          <a
            className='hover:underline text-xs'
            href={link.href}
            key={link.title}
          >
            {link.title}
          </a>
        ))}
      </div>
    </div>
  )
}

export default FooterAccordion

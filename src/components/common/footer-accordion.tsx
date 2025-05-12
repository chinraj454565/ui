"use client"

import { cn } from "@/libs/cn"
import Link from "next/link"
import { useState, type FC } from "react"
import { FiChevronDown } from "react-icons/fi"

interface FooterAccordionProps {
  title: string
  links: {
    title: string
    href: string
    target?: string
    requiresAuth?: boolean
  }[]
  customer?: any
  onAuthRequired?: () => void
}

const FooterAccordion: FC<FooterAccordionProps> = ({
  title,
  links,
  customer,
  onAuthRequired,
}) => {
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
        className={cn("space-y-2 text-sm gap-2 pb-5", {
          "hidden lg:block": !isOpen,
        })}
      >
        {links.map((link) => (
          <div key={link.title}>
            {link.requiresAuth && !customer ? (
              <button
                type='button'
                className='hover:underline text-xs inline-block text-left'
                onClick={onAuthRequired}
              >
                {link.title}
              </button>
            ) : (
              <Link
                className='hover:underline text-xs inline-block'
                href={link.href}
                target={link.target || "_self"}
              >
                {link.title}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FooterAccordion

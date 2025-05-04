"use client"
import Link from "next/link"
import { ReactNode, FC, useRef } from "react"

interface MenuProps {
  render: ReactNode
  children: ReactNode
  href?: string
  containSubItem?: boolean
  target?: string
  isOpen: boolean
  setOpen: (value: boolean) => void
}

const Menu: FC<MenuProps> = ({
  render,
  children,
  href,
  containSubItem,
  target,
  isOpen,
  setOpen,
}) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 300)
  }

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setOpen(true)
  }

  return (
    <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <Link
        href={href || "/product-category/all"}
        target={target}
        onClick={() => setOpen(false)}
        className='text-white py-4 px-4 flex text-sm hover:cursor-pointer relative'
      >
        {render}
        {containSubItem && (
          <span
            className='absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity'
            style={{
              opacity: isOpen ? 1 : 0,
              borderWidth: "0px 0.5em 0.625em",
              borderLeft: "solid transparent",
              borderRight: "solid transparent",
              borderBottom: "solid white",
              fontSize: "1.25em",
              display: "block",
            }}
          />
        )}
      </Link>

      {isOpen && containSubItem && (
        <>
          <div
            className='absolute top-full left-0 right-0 h-[100vh] bg-black/50 z-[999]'
            onClick={() => setOpen(false)}
          />
          <div className='absolute z-[1000] w-full top-full left-0 right-0'>
            <div className='bg-white rounded-b px-4'>
              <div className='container'>{children}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Menu

"use client"
import Link from "next/link"
import { ReactNode, useState, type FC } from "react"

interface MenuProps {
  render: ReactNode
  children: ReactNode
  href?: string
  containSubItem?: boolean
  target?: string
}

const Menu: FC<MenuProps> = ({
  render,
  children,
  href,
  containSubItem,
  target,
}) => {
  const [open, setOpen] = useState(false)
  return (
    <div
      onMouseOver={() => setOpen(true)}
      onClick={() => setOpen(false)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={href || "/product-category/all"}
        target={target}
        className='text-white py-4 px-4 flex text-sm hover:cursor-pointer relative'
      >
        {render}
        {containSubItem && (
          <span
            className='absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2
         opacity-0 transition-opacity pointer-events-none'
            style={{
              opacity: open ? 1 : 0,
              borderWidth: "0px 0.5em 0.625em",
              borderLeftStyle: "solid",
              borderLeftColor: "transparent",
              borderRightStyle: "solid",
              borderRightColor: "transparent",
              borderTopStyle: "initial",
              borderTopColor: "initial",
              borderBottomStyle: "solid",
              borderBottomColor: "white",
              fontSize: "1.25em",
              display: "block",
            }}
          />
        )}
      </Link>
      {open && containSubItem && (
        <>
          <div
            className='absolute
           bg-black/50  z-[1000] h-[100vh] top-full  left-0 right-0 '
          >
            <div className='container bg-white rounded-b px-4 py-8'>
              {children}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Menu

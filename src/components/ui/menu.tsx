"use client"
import Link from "next/link"
import { ReactNode, useState, type FC } from "react"
import { FiChevronDown } from "react-icons/fi"

interface MenuProps {
  render: ReactNode
  children: (props: { onClose: () => void }) => ReactNode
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
  const onClose = () => setOpen(false)

  return (
    <div>
      <Link
        href={href || "/product-category/all"}
        target={target}
        onClick={onClose}
        onMouseOver={() => setOpen(true)}
        onMouseLeave={onClose}
        className='flex items-center whitespace-nowrap text-black font-medium lg:py-4 py-3  px-3 lg:px-4 text-[10px] lg:text-[14px] hover:cursor-pointer relative group'
      >
        {render}

        {containSubItem && (
          <span
            className={`ml-1 transition-transform duration-300 ${
              open ? "rotate-180" : "rotate-0"
            }`}
          >
            <FiChevronDown size={16} />
          </span>
        )}

        {containSubItem && (
          <span
            className='absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2
     opacity-0 transition-opacity pointer-events-none'
            style={{
              opacity: open ? 1 : 0,
              // borderWidth: "0px 0.5em 0.625em",
              // borderLeftStyle: "solid",
              // borderLeftColor: "transparent",
              // borderRightStyle: "solid",
              // borderRightColor: "transparent",
              // borderTopStyle: "initial",
              // borderTopColor: "initial",
              // borderBottomStyle: "solid",
              // borderBottomColor: "white",
              fontSize: "1.25em",
              display: "block",
            }}
          />
        )}
      </Link>
      {open && containSubItem && (
        <>
          {/* <div
            className='absolute top-full left-0 right-0 h-[100vh] bg-black/50 z-[999]'
            onClick={onClose}
          /> */}
          <div className='absolute z-[1000] w-full top-full left-0 right-0'>
            <div
              onMouseOver={() => setOpen(true)}
              onMouseLeave={onClose}
              className='bg-white rounded-b px-4 '
            >
              <div className='container'>{children({ onClose })}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Menu

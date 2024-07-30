"use client"
import { ReactNode, useState, type FC } from "react"

interface MenuProps {
  render: ReactNode
  children: ReactNode
}

const Menu: FC<MenuProps> = ({ render, children }) => {
  const [open, setOpen] = useState(false)
  return (
    <div onMouseOver={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <a className='text-white py-4 px-4 flex text-sm hover:cursor-pointer relative'>
        {render}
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
      </a>
      {open && (
        <div
          className='absolute
          rounded bg-white z-10 px-4 py-8 top-full left-0 right-0 '
        >
          <div className='container'>{children}</div>
        </div>
      )}
    </div>
  )
}

export default Menu

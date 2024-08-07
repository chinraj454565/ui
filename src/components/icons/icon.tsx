import React from "react"

export interface IconProps {
  size?: number
  color?: string
  className?: string
}

const Icon: React.FC<IconProps & { children: React.ReactNode }> = ({
  size = 24,
  color = "currentColor",
  children,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill={color}
      xmlns='http://www.w3.org/2000/svg'
    >
      {children}
    </svg>
  )
}

export default Icon

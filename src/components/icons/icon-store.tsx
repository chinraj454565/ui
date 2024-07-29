import { cn } from "@/libs/cn"
import type { FC } from "react"

interface IconStoreProps {
  className?: string
}

const IconStore: FC<IconStoreProps> = ({ className }) => {
  return (
    <svg
      viewBox='0 0 24 24'
      style={{ opacity: 0.6 }}
      aria-hidden='true'
      className={cn(className)}
      data-comp='Icon StyledComponent '
    >
      <g>
        <path d='M1.5 24a.5.5 0 01-.5-.5v-20a.5.5 0 01.5-.5h21a.5.5 0 01.5.5v20a.5.5 0 01-.5.5h-21zM22 23V4H2v19h20z'></path>
        <path d='M0 23h24v1H0z'></path>
        <path d='M7.5 24a.5.5 0 01-.5-.5v-10a.5.5 0 01.5-.5h9a.5.5 0 01.5.5v10a.5.5 0 01-.5.5h-9zm8.5-1v-9H8v9h8z'></path>
        <path d='M11.5 13h1v11h-1zM1 6V5h22v1zm0 2V7h22v1zm0 2V9h22v1z'></path>
      </g>
    </svg>
  )
}

export default IconStore

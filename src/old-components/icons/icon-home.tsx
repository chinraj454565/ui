import type { FC } from "react"

interface IconHomeProps {
  className?: string
}

const IconHome: FC<IconHomeProps> = ({ className }) => {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' className={className}>
      <path d='M22.338 7.854v-.001l-9.516-6.404a1.494 1.494 0 0 0-1.676 0L1.661 7.842A1.5 1.5 0 0 0 1 9.085V22.5A1.5 1.5 0 0 0 2.5 24h6a1.5 1.5 0 0 0 1.5-1.5v-7a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v7a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V9.098c0-.5-.248-.966-.662-1.244Z' />
    </svg>
  )
}

export default IconHome

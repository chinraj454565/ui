import { Turnstile as TurnstileComponent } from "@marsidev/react-turnstile"
import type { FC } from "react"

interface TurnstileProps {
  onSuccess: () => void
  onError: () => void
  onExpire: () => void
}

const Turnstile: FC<TurnstileProps> = ({ onSuccess, onError, onExpire }) => {
  return (
    <TurnstileComponent
      siteKey='0x4AAAAAAA4jhbOthXPSgW8Z'
      onSuccess={onSuccess}
      onError={onError}
      onExpire={onExpire}
    />
  )
}

export default Turnstile

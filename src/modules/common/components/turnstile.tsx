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
      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY as string}
      onSuccess={onSuccess}
      onError={onError}
      onExpire={onExpire}
    />
  )
}

export default Turnstile

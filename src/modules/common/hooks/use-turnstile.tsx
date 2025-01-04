import Turnstile from "@/modules/common/components/turnstile"
import { useMemo, useState } from "react"

export const useTurnstile = () => {
  const [isVerified, setIsVerified] = useState(false)

  const TurnstileComponent = useMemo(
    () => (
      <Turnstile
        onSuccess={() => setIsVerified(true)}
        onError={() => setIsVerified(false)}
        onExpire={() => setIsVerified(false)}
      />
    ),
    []
  )

  return {
    TurnstileComponent,
    isVerified,
  }
}

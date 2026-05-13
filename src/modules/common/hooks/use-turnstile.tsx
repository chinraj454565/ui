import Turnstile from "@/modules/common/components/turnstile"
import { useMemo, useState } from "react"

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

export const useTurnstile = () => {
  // If no site key is configured (e.g. local dev), treat the gate as
  // already passed so forms remain submittable.
  const [isVerified, setIsVerified] = useState(!SITE_KEY)

  const TurnstileComponent = useMemo(
    () =>
      SITE_KEY ? (
        <Turnstile
          onSuccess={() => setIsVerified(true)}
          onError={() => setIsVerified(false)}
          onExpire={() => setIsVerified(false)}
        />
      ) : null,
    []
  )

  return {
    TurnstileComponent,
    isVerified,
  }
}

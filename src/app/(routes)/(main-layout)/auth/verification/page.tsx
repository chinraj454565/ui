import VerificationMailTemplate from "@/modules/verify/templates/verification"
import type { FC } from "react"

interface VerificationMailPageProps {
  searchParams: {
    code: string
  }
}

const VerificationMailPage: FC<VerificationMailPageProps> = ({
  searchParams,
}) => {
  return (
    <div>
      <VerificationMailTemplate {...searchParams} />
    </div>
  )
}

export default VerificationMailPage

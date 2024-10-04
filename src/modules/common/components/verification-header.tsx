import { useSession } from "@/modules/auth/queries/use-session"
import Link from "next/link"
import type { FC } from "react"

interface VerificationHeaderProps {}

const VerificationHeader: FC<VerificationHeaderProps> = ({}) => {
  const { customer } = useSession()
  if (!customer?.verifiedAt) {
    return (
      <div className='bg-red-200 text-red-500 text-center text-xs py-3'>
        Please verify your email address.{" "}
        <Link href='/account/verify' className='underline'>
          Verify
        </Link>
        .
      </div>
    )
  }
  return null
}

export default VerificationHeader

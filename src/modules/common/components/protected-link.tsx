"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FC } from "react"

interface ProtectedLinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

const ProtectedLink: FC<ProtectedLinkProps> = ({
  children,
  href,
  ...props
}) => {
  const router = useRouter()
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  return (
    <Link
      href={isAuthenticated ? href : "#"}
      onClick={(e) => {
        e.preventDefault()
        if (!isAuthenticated) {
          setCurrentView("sign-in-email")
        } else {
          router.push(href)
        }
      }}
      {...props}
    >
      {children}
    </Link>
  )
}
export default ProtectedLink

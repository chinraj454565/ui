import AccountLayout from "@/modules/account/layout/layout"
import type { FC, ReactNode } from "react"
import { Metadata } from "next"
// export const metadata: Metadata = {
//   title: "Account",
// }


interface LayoutProps {
  children: ReactNode
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return <AccountLayout>{children}</AccountLayout>
}

export default Layout

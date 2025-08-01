import type { FC, ReactNode } from "react"
import AccountMenu from "../components/menu"

interface AccountLayoutProps {
  children: ReactNode
}

const AccountLayout: FC<AccountLayoutProps> = ({ children }) => {
  return (
    <div className='!container max-w-5xl px-1 md:px-4 pb-10 overflow-x-hidden'>
      <div className='grid md:grid-cols-[240px_1fr] gap-4'>
        {/* Sidebar Menu */}
        <div className='order-2 md:order-1 border-t-8 md:border-t-0 md:border-r px-0 md:px-4'>
          <AccountMenu />
        </div>

        {/* Main Content */}
        <div className='order-1 md:order-2 overflow-x-hidden'>{children}</div>
      </div>
    </div>
  )
}

export default AccountLayout

import type { FC, ReactNode } from "react"
import AccountMenu from "../components/menu"

interface AccountLayoutProps {
  children: ReactNode
}

const AccountLayout: FC<AccountLayoutProps> = ({ children }) => {
  return (
    <div className='md:pb-20 container max-w-5xl px-0 md:px-4 !w-screen'>
      <div className='grid md:grid-cols-[20%_1fr]'>
        <div className='mb-10 border-t-8 px-4 md:border-t-0 order-2 md:order-1 md:border-r'>
          <div className=''>
            <AccountMenu />
          </div>
        </div>
        <div className='md:px-6 px-3 order-1 md:order-2'>{children}</div>
      </div>
    </div>
  )
}

export default AccountLayout

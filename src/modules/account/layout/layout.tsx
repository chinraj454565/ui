import type { FC, ReactNode } from "react"
import AccountMenu from "../components/menu"

interface AccountLayoutProps {
  children: ReactNode
}

const AccountLayout: FC<AccountLayoutProps> = ({ children }) => {
  return (
    <div className='container max-w-5xl md:pb-20'>
      <div className='grid grid-cols-[20%_1fr]'>
        <div className='mb-10 md:border-r'>
          <AccountMenu />
        </div>
        <div className='px-6'>{children}</div>
      </div>
    </div>
  )
}

export default AccountLayout

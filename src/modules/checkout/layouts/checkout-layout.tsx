import type { FC } from "react"
import CheckoutHeader from "../components/header"

interface CheckoutLayoutTemplateProps {
  children: React.ReactNode
}

const CheckoutLayoutTemplate: FC<CheckoutLayoutTemplateProps> = ({
  children,
}) => {
  return (
    <>
      <CheckoutHeader />
      {children}
    </>
  )
}

export default CheckoutLayoutTemplate

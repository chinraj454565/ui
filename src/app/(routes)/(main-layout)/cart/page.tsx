import CartTemplate from "@/modules/cart/template"
import type { FC } from "react"
// export const metadata: Metadata = {
//   title: "Cart",
// }

interface CartPageProps {
  searchParams: Promise<{
    payment_failed?: string
  }>
}

const CartPage: FC<CartPageProps> = async ({ searchParams }) => {
  const { payment_failed } = await searchParams

  return (
    <>
      <div className='container mt-6'>
        <CartTemplate paymentFailed={payment_failed} />
      </div>
    </>
  )
}

export default CartPage

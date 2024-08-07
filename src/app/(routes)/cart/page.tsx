import CartTemplate from "@/modules/cart/template"
import type { FC } from "react"

interface CartPageProps {}

const CartPage: FC<CartPageProps> = () => {
  return (
    <>
      <div className='container'>
        <CartTemplate />
      </div>
    </>
  )
}

export default CartPage

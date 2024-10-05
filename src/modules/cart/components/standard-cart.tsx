import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import { ICart } from "@/modules/types/cart"
import { Button, Card } from "@mantine/core"
import type { FC } from "react"
import { IconStandardCart } from "../../../components/icons"
import CartProduct from "./cart-product"

interface StandardCartProps {
  cart: ICart | null | undefined
}

const StandardCart: FC<StandardCartProps> = (props) => {
  const { cart } = props
  const { setCurrentView } = useAuthModalStore()

  return (
    <Card shadow='xl' className='shadow-card w-full'>
      <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
        <IconStandardCart size={24} color='#000000' />
        <p className='text-xl font-bold'>
          Get It Shipped ({cart?.lineItems?.length})
        </p>
      </Card.Section>
      <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
        <p className='text-sm'>
          You now qualify for
          <strong className='text-primary'>FREE Standard Shipping.</strong>
        </p>
      </Card.Section>
      <Card.Section className='p-4'>
        <div className='divide-y'>
          {cart?.lineItems.length == 0 && (
            <div className='flex flex-col items-center justify-center gap-2'>
              <p className='text-lg max-w-md text-center font-semibold'>
                Your basket is currently empty.
              </p>
              <SignedOut>
                <Button
                  color='primary'
                  onClick={() => setCurrentView("sign-in-email")}
                  radius='xl'
                  size='sm'
                >
                  Sign In
                </Button>
              </SignedOut>
            </div>
          )}
          {cart?.lineItems?.map((e) => {
            return <CartProduct lineItem={e} key={e.id} />
          })}
        </div>
      </Card.Section>
    </Card>
  )
}

export default StandardCart

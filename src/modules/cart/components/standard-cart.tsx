import { useAuthModalStore } from "@/modules/auth/store"
import { ICart } from "@/modules/types/cart"
import { Button, Card, Skeleton } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { IconStandardCart } from "../../../components/icons"
import { useCart } from "../providers/CartProvider"
import CartProduct from "./cart-product"
import CartProductLoader from "./cart-product-loader"

interface StandardCartProps {
  cart: ICart | null | undefined
}

const StandardCart: FC<StandardCartProps> = (props) => {
  const { cart, isLoading } = useCart()
  const { setCurrentView } = useAuthModalStore()

  return (
    <Card shadow='xl' className='shadow-card w-full'>
      {cart?.lineItems.length!! > 0 && !isLoading && (
        <>
          <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
            <IconStandardCart size={24} color='#000000' />
            <p className='text-xl font-bold'>
              Get It Shipped ({cart?.lineItems?.length})
            </p>
          </Card.Section>
          {/* <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
            <p className='text-sm'>
              You now qualify for
              <strong className='text-primary'>FREE Standard Shipping.</strong>
            </p>
          </Card.Section> */}
          <Card.Section className='p-4'>
            <div className='divide-y'>
              {cart?.lineItems?.map((e) => {
                return <CartProduct lineItem={e} key={e.id} />
              })}
            </div>
          </Card.Section>
        </>
      )}
      {cart?.lineItems.length == 0 && !isLoading && (
        <Card.Section className='p-10'>
          <div className='flex flex-col items-center justify-center gap-2'>
            <p className='text-xl max-w-md text-center font-semibold'>
              Your basket is currently empty.
            </p>

            <Button component={Link} href='/' color='primary'>
              Shop Now
            </Button>
          </div>
        </Card.Section>
      )}

      {isLoading && (
        <>
          <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
            <IconStandardCart size={24} color='#000000' />
            <Skeleton height={24} width={200} />
          </Card.Section>
          <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
            <Skeleton height={16} width={300} />
          </Card.Section>
          <Card.Section className='p-4'>
            <div className='divide-y'>
              <CartProductLoader />
              <CartProductLoader />
              <CartProductLoader />
            </div>
          </Card.Section>
        </>
      )}
    </Card>
  )
}

export default StandardCart

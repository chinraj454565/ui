"use client"

import ProductImage from "@/modules/product/components/product-image"
import { ICart } from "@/modules/types/cart"
import { IProduct, IProductVariant } from "@/modules/types/product"
import { Anchor, Card, Indicator } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import OrderButton from "../components/order-button"
import { OrderNote } from "./order-note"

interface DeliveryProps {
  cart: ICart
  onPlaceOrder: () => void
}

const Delivery: FC<DeliveryProps> = ({ cart, onPlaceOrder }) => {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }
  return (
    <div className=' py-4 flex flex-col gap-4'>
      <h2 className='text-lg md:text-xl font-bold'>Items and Delivery</h2>
      {/* <Box
        p='sm'
        mt='lg'
        className='rounded-sm bg-secondary border-l-8 border-primary gap-3 flex flex-col'
      >
        <div className='flex items-center gap-2'>
          <HiInformationCircle className='w-7 h-7 text-gray-400' />
          <p className='text-base font-bold'>
            One Time Password required at time of delivery
          </p>
        </div>
        <p className='text-sm'>
          Please ensure someone will be available to receive this delivery.
          <Anchor className='text-sm' href='/'>
            Learn More.
          </Anchor>
        </p>
      </Box> */}

      {cart?.lineItems?.map((item) => (
        <Card withBorder key={item.id}>
          {/* <div>
            <p className='text-green-600 font-semibold'>
              Guaranteed Delivery: 29 Jan 2024
            </p>
            <p className='text-xs'>
              If you order in the next 20 hours and 54 minutes (
              <Anchor className='text-xs'>Details</Anchor>)
            </p>
          </div> */}
          <div className='grid md:grid-cols-2 gap-4 mt-2'>
            <div className='flex items-center gap-2'>
              <div className='w-24 h-24'>
                <Indicator
                  inline
                  size='22'
                  label={item?.quantity}
                  classNames={{
                    indicator: "!z-[100]",
                  }}
                >
                  <ProductImage
                    product={item?.product as IProduct}
                    currentVariant={item?.productVariant as IProductVariant}
                    alt={item.title || ""}
                    width={150}
                    className='w-full aspect-square h-full object-cover'
                    height={150}
                  />
                </Indicator>
              </div>
              <div className='flex flex-col gap-0.5 text-xs font-bold'>
                <p>{item?.product?.title}</p>
                {/* <p>Size: {item?.productVariant?.title}</p> */}
                <p>₹{item?.productVariant?.currentPrice}</p>
                {/* <Select
                  size='xs'
                  data={["1", "2", "3", "4", "5"]}
                  placeholder='Quantity'
                  value={item?.quantity.toString()}
                /> */}
              </div>
            </div>
            {/* <div>
              <p className='text-sm font-bold'>Delivery Options</p>
              <Radio.Group className='mt-2'>
                <div className=' pb-5'>
                  <Radio
                    value='free'
                    label={
                      <div className='flex flex-col text-sm'>
                        <p className='font-bold text-xs'>FREE - Standard</p>
                        <p className='text-emerald-600 font-bold text-xs'>
                          Delivery by Mon, Aug 12
                        </p>
                      </div>
                    }
                  />
                </div>
              </Radio.Group>
            </div> */}
          </div>
        </Card>
      ))}

      <OrderNote />

      <Card
        withBorder
        className='fixed lg:static bottom-0 w-full left-0 bg-white z-[1000] h-auto'
      >
        <div className='flex flex-col lg:flex-row items-center gap-4'>
          <OrderButton
            cart={cart}
            onPlaceOrder={onPlaceOrder}
            radius='xl'
            size='sm'
            className='block w-full lg:w-auto '
          />
          <div className='flex flex-col gap-0.5'>
            <p className='text-sm font-semibold'>
              Order Total: {formatPrice(cart?.total || 0)}
            </p>
            <p className='text-xs'>
              By placing your order, you agree to Beauty Barn{" "}
              <Anchor
                component={Link}
                href='/privacy-policy'
                target='_blank'
                className='text-xs'
              >
                privacy notice
              </Anchor>{" "}
              and{" "}
              <Anchor
                component={Link}
                href='/terms-and-conditions'
                target='_blank'
                className='text-xs'
              >
                conditions of use.
              </Anchor>
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Delivery

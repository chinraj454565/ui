import ProductImage from "@/modules/product/components/product-image"
import { IOrderItem } from "@/modules/types/order"
import { Button } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"

interface OrderProductCardProps {
  orderItem: IOrderItem;
  showActions?: {
    support?: boolean;
    review?: boolean;
  };
}

const OrderProductCard: FC<OrderProductCardProps> = ({
  orderItem,
  showActions = { support: true, review: true },
}) => {
  return (
    <div className='flex flex-col md:flex-row gap-2 items-center justify-between'>
      <div className='flex gap-2 items-center'>
        <div className='w-[100px]'>
          <ProductImage
            product={orderItem?.product}
            width={150}
            height={150}
            className='object-contain w-full h-full'
          />
        </div>
        <div className='flex flex-col gap-1'>
          <Link
            href={`/product/${orderItem.product?.handle}`}
            className='text-sm hover:underline'
          >
            {orderItem.product?.title}
          </Link>
          <p className='text-xs'>x{orderItem.quantity}</p>

          <p className='text-xs text-primary'>₹ {orderItem.unitPrice}</p>
        </div>
      </div>
      {(showActions.support || showActions.review) && (
        <div className='md:w-[230px] flex flex-col lg:flex-row w-full lg:block md:space-y-2 gap-2'>
          {showActions.support && (
            <Button
              component={Link}
              href={`https://web.whatsapp.com/send?phone=916009573246&text=Need help with order id: ${orderItem.orderId}`}
              target='_blank'
              variant='filled'
              fullWidth
              size='xs'
            >
              Get Product Support
            </Button>
          )}
          {/* <Button variant='default' fullWidth size='xs'>
                Print Packing Slip
              </Button> */}
          {showActions.review && orderItem.product?.reviews?.length === 0 && (
            <Button
              component={Link}
              href={`/product/${orderItem.product?.handle}/review`}
              variant='default'
              fullWidth
              size='xs'
            >
              Write Product Review
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export default OrderProductCard

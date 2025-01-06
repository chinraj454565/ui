import { IOrder, PaymentStatus } from "@/modules/types/order"
import { Anchor, Badge, Button, Card, Popover } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import dayjs from "dayjs"
import Link from "next/link"
import type { FC } from "react"
import { IoChevronDown } from "react-icons/io5"
import OrderProductCard from "./order-history-product-card"

interface OrderCardProps {
  order: IOrder
  single?: boolean
}

const OrderCard: FC<OrderCardProps> = ({ order, single }) => {
  const [opened, { open, close }] = useDisclosure(false)
  return (
    <Card withBorder radius='md'>
      <Card.Section className='bg-secondary px-2 py-3 flex flex-col md:flex-row justify-between'>
        <div className='flex order-2 md:order-1 flex-col md:flex-row gap-2'>
          <div className='md:w-[110px]'>
            <p className='text-xs uppercase'>Order Placed</p>
            <p className='text-sm font-semibold'>
              {dayjs(order.createdAt).format("DD MMM, YYYY")}
            </p>
          </div>
          <div className='md:w-[80px]'>
            <p className='text-xs uppercase'>Total</p>
            <p className='text-sm font-semibold'>₹{order.total}</p>
          </div>
          <div className='md:w-[110px]'>
            <p className='text-xs uppercase'>Ship To</p>
            <Popover
              width={400}
              position='bottom'
              withArrow
              shadow='md'
              opened={opened}
            >
              <Popover.Target>
                <p
                  className='text-primary whitespace-nowrap flex items-center gap-0.5 text-sm'
                  onMouseEnter={open}
                  onMouseLeave={close}
                >
                  {order.shippingAddress?.firstName}{" "}
                  {order.shippingAddress?.lastName}
                  <IoChevronDown />
                </p>
              </Popover.Target>
              <Popover.Dropdown
                className='text-sm'
                style={{ pointerEvents: "none" }}
              >
                <p>
                  <strong>
                    {order.shippingAddress?.firstName}
                    {order.shippingAddress?.lastName}
                  </strong>
                </p>
                <p>
                  {order.shippingAddress?.street},{order.shippingAddress?.city},
                  {order.shippingAddress?.state},
                  {order.shippingAddress?.zipCode}
                </p>

                {order.shippingAddress?.phone && (
                  <p>Phone: {order.shippingAddress?.phone}</p>
                )}
              </Popover.Dropdown>
            </Popover>
          </div>
        </div>
        <div className='order-1 md:order-2 flex flex-wrap mb-1 md:mb-0'>
          <p className='text-xs'>Order # {order.id}</p>
          {!single && (
            <div className='flex justify-end'>
              <Anchor
                component={Link}
                className='text-xs'
                underline='always'
                href={`/account/orders/${order.id}`}
              >
                View Order
              </Anchor>
            </div>
          )}
        </div>
      </Card.Section>
      <Card.Section className='p-3'>
        <div className='flex flex-col lg:flex-row gap-3 justify-between lg:items-center'>
          <div>
            <p className='text-base font-bold'>
              {order.deliveredAt
                ? `Delivered on ${dayjs(order.deliveredAt).format(
                    "DD-MMM-YYYY"
                  )}`
                : order.status.replace("_", " ")}
            </p>
            <p className='text-sm'>
              Package {order.deliveredAt ? "was" : "will be"} handed to resident
            </p>
          </div>
          <Badge
            variant='light'
            color={
              order.payments?.status === PaymentStatus.PAID
                ? "green"
                : order.payments?.status === PaymentStatus.PENDING
                ? "yellow"
                : order.payments?.status === PaymentStatus.FAILED
                ? "red"
                : order.payments?.status === PaymentStatus.REFUNDED
                ? "blue"
                : "gray"
            }
          >
            {order.payments?.status === PaymentStatus.PAID
              ? "Paid"
              : order.payments?.status === PaymentStatus.PENDING
              ? "Payment Pending"
              : order.payments?.status === PaymentStatus.FAILED
              ? "Payment Failed"
              : order.payments?.status === PaymentStatus.REFUNDED
              ? "Refunded"
              : "Unknown Status"}
          </Badge>
          <div className='w-[230px]'>
            <Button
              component={Link}
              href='https://track.beautybarn.in/'
              target='_blank'
              variant='default'
              fullWidth
              size='xs'
            >
              Track Order
            </Button>
          </div>
        </div>
        <div className='flex flex-col lg:flex-row gap-3  mt-3'>
          <div className='flex-1 space-y-3'>
            {order.orderItems.map((item) => (
              <OrderProductCard key={item.id} orderItem={item} />
            ))}
          </div>
        </div>
      </Card.Section>
      {/* <Card.Section className=''>
        <div className='border-t px-2 py-1'>
          <Button variant='subtle' size='compact-sm'>
            Archive Order
          </Button>
        </div>
      </Card.Section> */}
    </Card>
  )
}

export default OrderCard

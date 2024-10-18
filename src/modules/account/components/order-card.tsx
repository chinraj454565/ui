import { IOrder } from "@/modules/types/order"
import { Button, Card, Popover } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import dayjs from "dayjs"
import type { FC } from "react"
import { IoChevronDown } from "react-icons/io5"
import OrderProductCard from "./order-history-product-card"

interface OrderCardProps {
  order: IOrder
}

const OrderCard: FC<OrderCardProps> = ({ order }) => {
  const [opened, { open, close }] = useDisclosure(false)
  return (
    <Card withBorder radius='md'>
      <Card.Section className='bg-secondary px-2 py-3 flex justify-between'>
        <div className='flex flex-col md:flex-row gap-2'>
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
              width={200}
              position='bottom'
              withArrow
              shadow='md'
              opened={opened}
            >
              <Popover.Target>
                <p
                  className='text-primary flex items-center gap-0.5 text-sm'
                  onMouseEnter={open}
                  onMouseLeave={close}
                >
                  {order.OrderAddress?.firstName} {order.OrderAddress?.lastName}
                  <IoChevronDown />
                </p>
              </Popover.Target>
              <Popover.Dropdown
                className='text-sm'
                style={{ pointerEvents: "none" }}
              >
                <p>
                  <strong>
                    {order.OrderAddress?.firstName}
                    {order.OrderAddress?.lastName}
                  </strong>
                </p>
                <p>
                  {order.OrderAddress?.street},{order.OrderAddress?.city},
                  {order.OrderAddress?.state},{order.OrderAddress?.zipCode}
                </p>

                {order.OrderAddress?.phone && (
                  <p>Phone: {order.OrderAddress?.phone}</p>
                )}
              </Popover.Dropdown>
            </Popover>
          </div>
        </div>
        <div>
          <p className='text-sm font-bold'>Order # {order.displayId}</p>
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
                : "Not Delivered"}
            </p>
            <p className='text-sm'>
              Package {order.deliveredAt ? "was" : "will be"} handed to resident
            </p>
          </div>
          <div className='w-[230px]'>
            <Button variant='default' fullWidth size='xs'>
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
          <div className='md:w-[230px] flex flex-wrap lg:block space-y-2'>
            <Button variant='filled' fullWidth size='xs'>
              Get Product Support
            </Button>
            {/* <Button variant='default' fullWidth size='xs'>
              Print Packing Slip
            </Button> */}
            <Button variant='default' fullWidth size='xs'>
              Write Product Review
            </Button>
          </div>
        </div>
      </Card.Section>
      <Card.Section className=''>
        <div className='border-t px-2 py-1'>
          <Button variant='subtle' size='compact-sm'>
            Archive Order
          </Button>
        </div>
      </Card.Section>
    </Card>
  )
}

export default OrderCard

import { Button, Card, Popover } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import { IoChevronDown } from "react-icons/io5"
import OrderHistoryProductCard from "./order-history-product-card"

interface OrderHistoryCardProps {}

const OrderHistoryCard: FC<OrderHistoryCardProps> = () => {
  const [opened, { open, close }] = useDisclosure(false)
  return (
    <Card withBorder radius='md'>
      <Card.Section className='bg-secondary px-2 py-3 flex justify-between'>
        <div className='flex flex-col md:flex-row gap-2'>
          <div className='md:w-[110px]'>
            <p className='text-xs uppercase'>Order Placed</p>
            <p className='text-sm font-semibold'>30 Jan, 2024</p>
          </div>
          <div className='md:w-[80px]'>
            <p className='text-xs uppercase'>Total</p>
            <p className='text-sm font-semibold'>₹1,499</p>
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
                  Tanmay Bhatt
                  <IoChevronDown />
                </p>
              </Popover.Target>
              <Popover.Dropdown
                className='text-sm'
                style={{ pointerEvents: "none" }}
              >
                <p>
                  <strong>Ram Sum</strong>
                </p>
                <p>16D, Winter Garden,</p>
                <p>Cosmos Lounge Mulla Baug, Manpada,</p>
                <p>Thane, west THANE, MAHARASHTRA 400610 India</p>
                <p>Phone: 8369386910</p>
              </Popover.Dropdown>
            </Popover>
          </div>
        </div>
        <div>
          <p className='text-sm font-bold'>Order # 123-4567890</p>
        </div>
      </Card.Section>
      <Card.Section className='p-3'>
        <div className='flex flex-col lg:flex-row gap-3 justify-between lg:items-center'>
          <div>
            <p className='text-base font-bold'>Delivered 02-Aug-2024</p>
            <p className='text-sm'>Package was handed to resident</p>
          </div>
          <div className='w-[230px]'>
            <Button variant='default' fullWidth size='xs'>
              Track Order
            </Button>
          </div>
        </div>
        <div className='flex flex-col lg:flex-row gap-3  mt-3'>
          <div className='flex-1 space-y-3'>
            <OrderHistoryProductCard />
            <OrderHistoryProductCard />
          </div>
          <div className='md:w-[230px] flex flex-wrap lg:block space-y-2'>
            <Button variant='filled' fullWidth size='xs'>
              Get Product Support
            </Button>
            <Button variant='default' fullWidth size='xs'>
              Print Packing Slip
            </Button>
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

export default OrderHistoryCard

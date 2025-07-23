import { Card, Skeleton } from "@mantine/core"
import type { FC } from "react"

interface OrderCardLoadingProps {}

const OrderCardLoading: FC<OrderCardLoadingProps> = () => {
  return (
    <Card withBorder radius='md'>
      <Card.Section className='bg-secondary px-2 py-3 flex justify-between'>
        <div className='flex flex-col md:flex-row gap-2'>
          <div className='md:w-[110px]'>
            <Skeleton height={10} width='80%' mb={6} />
            <Skeleton height={14} width='60%' />
          </div>
          <div className='md:w-[80px]'>
            <Skeleton height={10} width='80%' mb={6} />
            <Skeleton height={14} width='60%' />
          </div>
          <div className='md:w-[110px]'>
            <Skeleton height={10} width='80%' mb={6} />
            <Skeleton height={14} width='60%' />
          </div>
        </div>
        <div>
          <Skeleton height={14} width={120} />
        </div>
      </Card.Section>
      <Card.Section className='p-3'>
        <div className='flex flex-col lg:flex-row gap-3 justify-between lg:items-center'>
          <div>
            <Skeleton height={18} width='60%' mb={6} />
            <Skeleton height={14} width='80%' />
          </div>
          <div className='w-[230px]'>
            <Skeleton height={30} width='100%' />
          </div>
        </div>
        <div className='flex flex-col lg:flex-row gap-3 mt-3'>
          <div className='flex-1 space-y-3'>
            <Skeleton height={100} width='100%' />
            <Skeleton height={100} width='100%' />
          </div>
          <div className='md:w-[230px] flex flex-wrap lg:block space-y-2'>
            <Skeleton height={30} width='100%' mb={8} />
            <Skeleton height={30} width='100%' mb={8} />
            <Skeleton height={30} width='100%' />
          </div>
        </div>
      </Card.Section>
      <Card.Section className=''>
        <div className='border-t px-2 py-1'>
          <Skeleton height={30} width={120} />
        </div>
      </Card.Section>
    </Card>
  )
}

export default OrderCardLoading

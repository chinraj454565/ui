"use client"
import { Button, Card, Skeleton, Text } from "@mantine/core"
import { FC } from "react"

const BuyNowConfirmationSkeleton: FC = () => {
  return (
    <div className='space-y-6'>
      <div className='space-y-4'>
        {/* Delivery Address Section */}
        <div className='space-y-3'>
          <Text size='sm' fw={600} c='gray.8'>
            Delivery to
          </Text>
          <Card withBorder className='p-4'>
            <div className='flex justify-between items-start'>
              <div className='flex-1'>
                <Skeleton height={16} width='60%' mb={8} />
                <Skeleton height={14} width='80%' mb={4} />
                <Skeleton height={14} width='70%' />
              </div>
              <Skeleton height={24} width={100} />
            </div>
          </Card>
        </div>

        {/* Payment Method Section */}
        <div className='space-y-3'>
          <Text size='sm' fw={600} c='gray.8'>
            Pay with
          </Text>
          <Card withBorder className='p-4'>
            <div className='flex items-center justify-between'>
              <Skeleton height={16} width='50%' />
              <Skeleton height={24} width={100} />
            </div>
          </Card>
        </div>

        {/* Total Amount Section */}
        <Card withBorder className='p-4'>
          <div className='flex justify-between items-center'>
            <Text fw={600} size='lg'>
              Total Amount
            </Text>
            <Skeleton height={28} width={120} />
          </div>
          <Text size='xs' c='dimmed' mt='xs'>
            (includes tax)
          </Text>
        </Card>
      </div>

      {/* Place Order Button Section */}
      <div className='pt-4 border-t'>
        <Button
          size='lg'
          fullWidth
          color='primary'
          radius='md'
          disabled
          loading
        >
          PLACE ORDER
        </Button>
      </div>
    </div>
  )
}

export default BuyNowConfirmationSkeleton

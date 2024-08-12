import FloatingLabelInput from "@/components/common/floating-label-input"
import { Button } from "@mantine/core"
import type { FC } from "react"

interface ShippingDetailProps {}

const ShippingDetail: FC<ShippingDetailProps> = () => {
  return (
    <div className=' py-4'>
      <h2 className='text-xl md:text-2xl font-bold'>Shipping Address</h2>
      <div className='grid grid-cols-2 gap-4 mt-4'>
        <FloatingLabelInput label='First Name *' placeholder='First Name' />
        <FloatingLabelInput label='Last Name *' placeholder='Last Name' />
        <FloatingLabelInput
          label='Phone *'
          placeholder='Enter 10-digit mobile number'
          maxLength={12}
          title='Please enter a valid 10-digit Indian mobile number'
          pattern='[6-9]\d{3} \d{4} \d{2}'
        />
        <FloatingLabelInput label='Email *' placeholder='Email' />
        <FloatingLabelInput
          label='Street Address *'
          placeholder='Address'
          containerClassName='col-span-2'
        />
        <FloatingLabelInput
          label='Door buzzer, Apt, Floor, etc. *'
          placeholder='Address'
          containerClassName=''
        />
        <div className='col-span-2 grid grid-cols-3 items-center gap-4'>
          <FloatingLabelInput
            label='ZIP / Postal Code*'
            placeholder='Last Name'
          />
          <p className='text-xs'>
            Enter ZIP/Postal Code to see City and State/Region.
          </p>
        </div>
      </div>
      <Button px='xl' mt='sm' radius='xl' color='primary'>
        Save & Continue
      </Button>
    </div>
  )
}

export default ShippingDetail

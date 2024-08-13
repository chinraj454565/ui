import { Button, Checkbox, NumberInput, Select, TextInput } from "@mantine/core"
import type { FC } from "react"

interface AddressFormProps {
  onCancel: () => void
}

const AddressForm: FC<AddressFormProps> = ({ onCancel }) => {
  return (
    <div className='max-w-2xl grid grid-cols-2 gap-4 mt-2'>
      <TextInput label='First Name' withAsterisk placeholder='First Name' />
      <TextInput label='Last Name' withAsterisk placeholder='Last Name' />
      <Select
        label='Country'
        placeholder='Country'
        withAsterisk
        data={[
          { label: "United States", value: "US" },
          { label: "Canada", value: "CA" },
          { label: "India", value: "IN" },
        ]}
      />
      <NumberInput label='Phone Number' placeholder='Phone Number' />
      <TextInput
        label='Street Address'
        withAsterisk
        placeholder='Street Address'
        className='col-span-2'
      />
      <div className='col-span-2 grid grid-cols-3 gap-5'>
        <TextInput label='Zip Code' withAsterisk placeholder='Zip Code' />
        <TextInput label='City' withAsterisk placeholder='City' />
        <TextInput label='State' withAsterisk placeholder='State' />
      </div>

      <div className='col-span-2 '>
        <Checkbox label='Set as default shipping address' />
        <div className='flex  gap-2 mt-5'>
          <Button variant='default' onClick={onCancel} px='xl'>
            Cancel
          </Button>
          <Button px='xl'>Save</Button>
        </div>
      </div>
    </div>
  )
}

export default AddressForm

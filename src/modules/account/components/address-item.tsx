"use client"
import {
  Anchor,
  Button,
  Checkbox,
  NumberInput,
  Select,
  TextInput,
} from "@mantine/core"
import { useState, type FC } from "react"
import { IoAdd } from "react-icons/io5"

interface AddressItemProps {
  withData?: boolean
  isDefault?: boolean
}

const AddressItem: FC<AddressItemProps> = ({ withData, isDefault }) => {
  const [showForm, setShowForm] = useState(false)
  if (withData) {
    return (
      <div className='flex justify-between py-5 '>
        <div className='text-sm flex flex-col gap-1'>
          <span>King W</span>
          <span>4241 Adams Drive</span>
          <span>{`Sweeny, TX 77878`}</span>
          <span>{`United States`}</span>
          <span>{`+1 281-330-8004`}</span>
          {isDefault && (
            <span className='text-gray-500'>Default shipping address</span>
          )}
        </div>

        <Anchor size='sm'>Edit</Anchor>
      </div>
    )
  }
  if (showForm) {
    return (
      <div className='py-5'>
        <p className='font-bold'>Add Address</p>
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
              <Button
                variant='default'
                onClick={() => setShowForm(false)}
                px='xl'
              >
                Cancel
              </Button>
              <Button px='xl'>Save</Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className='py-5'>
      <Button
        size='sm'
        onClick={() => setShowForm(true)}
        variant='light'
        leftSection={<IoAdd />}
      >
        Add new address
      </Button>
    </div>
  )
}

export default AddressItem

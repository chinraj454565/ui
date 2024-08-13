"use client"
import { Anchor, Button } from "@mantine/core"
import { useState, type FC } from "react"
import { IoAdd } from "react-icons/io5"
import AddressForm from "../forms/address-form"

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
        <AddressForm onCancel={() => setShowForm(false)} />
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

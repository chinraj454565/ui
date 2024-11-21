"use client"

import { Button } from "@mantine/core"
import { useState, type FC } from "react"
import { IoAdd } from "react-icons/io5"
import AddressItem from "../components/address-item"
import AddressForm from "../forms/address/form"
import useAddresses from "../queries/use-addresses"

interface AddressesTemplateProps {}

const AddressesTemplate: FC<AddressesTemplateProps> = () => {
  const { data: addresses } = useAddresses()
  const [showForm, setShowForm] = useState(false)
  return (
    <div className='divide-y mt-5'>
      {addresses?.data?.data?.map((address) => (
        <AddressItem key={address.id} address={address} />
      ))}
      {showForm && (
        <div className='py-5'>
          <p className='font-bold'>Add Address</p>
          <AddressForm onCancel={() => setShowForm(false)} />
        </div>
      )}

      <Button
        leftSection={<IoAdd />}
        size='sm'
        mb='sm'
        onClick={() => setShowForm(true)}
        variant='light'
      >
        Add Address
      </Button>
    </div>
  )
}

export default AddressesTemplate

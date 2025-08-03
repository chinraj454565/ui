"use client"

import { Button } from "@mantine/core"
import { useState, type FC } from "react"
import { IoAdd } from "react-icons/io5"
import AddressItem from "../components/address-item"
import AddressForm from "../forms/address/form"
import useAddresses from "../queries/use-addresses"
import Image from "next/image"

interface AddressesTemplateProps {}

const AddressesTemplate: FC<AddressesTemplateProps> = () => {
  const { data: addresses } = useAddresses()
  const [showForm, setShowForm] = useState(false)

  const isEmpty = !addresses?.data?.data?.length

  return (
    <div className='mt-5'>
      <div className='flex items-center justify-between'>
        <h1 className='md:text-2xl text-xl font-bold pb-5 '>Addresses</h1>

        <p
          className='font-bold text-primary cursor-pointer'
          onClick={() => setShowForm(true)}
        >
          Add Address
        </p>
      </div>
      {showForm && (
        <div className='py-5 '>
          <AddressForm onCancel={() => setShowForm(false)} />
        </div>
      )}
      {isEmpty && !showForm ? (
        <div className='flex flex-col items-center justify-center py-20 text-center'>
          <Image src='/location.png' alt='No Address' width={80} height={80} />
          <h2 className='mt-4 text-lg font-semibold'>No addresses saved</h2>
          <p className='text-sm text-gray-600 mb-4 font-semibold'>
            Add your addresses and enjoy faster checkout
          </p>
          <Button
            color='primary'
            className='rounded-[3px]'
            onClick={() => setShowForm(true)}
          >
            Add new Address
          </Button>
        </div>
      ) : (
        <>
          <div className='divide-y'>
            {addresses?.data?.data?.map((address) => (
              <AddressItem key={address.id} address={address} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default AddressesTemplate

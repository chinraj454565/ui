"use client"
import { IAddress } from "@/modules/types/address"
import { Anchor, Button, Group, Radio, Text } from "@mantine/core"
import React, { useEffect } from "react"
import { toast } from "react-toastify"
import { AddressItem } from "../components/address-item"
import { useCheckoutStore } from "../store/use-checkout-store"

interface AddressListProps {
  addresses: IAddress[]
  handleAddNewAddress: () => void
  onEdit: (address: IAddress) => void
  onRemove: (addressId: string) => void
  setSelectedAddress: (address: IAddress) => void
  selectedAddress: IAddress | null
  isLoading?: boolean
}

export const AddressList: React.FC<AddressListProps> = ({
  addresses,
  onEdit,
  onRemove,
  handleAddNewAddress,
  setSelectedAddress,
  selectedAddress,
  isLoading,
}) => {
  const { setTempSelectedId, tempSelectedId, setShowAddressList } =
    useCheckoutStore()

  useEffect(() => {
    setTempSelectedId(selectedAddress?.id ?? null)
  }, [selectedAddress, setTempSelectedId])

  if (isLoading) {
    return <div className='animate-pulse h-32 bg-gray-100 rounded' />
  }

  if (!addresses?.length) {
    return (
      <div className='border p-4 rounded text-center'>
        <Text className='text-gray-600 mb-2'>No addresses found</Text>
        <Anchor onClick={handleAddNewAddress}>Add your first address</Anchor>
      </div>
    )
  }

  const handleConfirmAddress = () => {
    console.log("handleConfirmAddress - Selected address ID:", tempSelectedId)

    if (!tempSelectedId) {
      console.log("handleConfirmAddress - No address selected")
      return
    }

    const address = addresses.find((address) => address?.id === tempSelectedId)

    if (address) {
      console.log("handleConfirmAddress - Found address:", address.id)
      setSelectedAddress(address)
    } else {
      console.error(
        "handleConfirmAddress - Address not found for ID:",
        tempSelectedId
      )
      toast.error("Selected address not found")
    }
  }

  return (
    <div className='space-y-3'>
      <Radio.Group
        value={tempSelectedId}
        onChange={setTempSelectedId}
        aria-label='Select delivery address'
      >
        <Group className='border p-3 rounded'>
          <div className='flex justify-between items-center w-full border-b pb-2'>
            <Text className='font-semibold'>Addresses</Text>
            <Anchor
              onClick={handleAddNewAddress}
              className='text-sm'
              aria-label='Add new address'
            >
              Add new address
            </Anchor>
          </div>
          <div className='w-full space-y-2'>
            {addresses.map((address) => (
              <AddressItem
                key={address.id}
                address={address}
                selectedAddress={selectedAddress}
                onEdit={onEdit}
                onRemove={onRemove}
              />
            ))}
          </div>
        </Group>
      </Radio.Group>

      <Button
        onClick={handleConfirmAddress}
        disabled={!tempSelectedId}
        color='primary'
      >
        Use this address
      </Button>
    </div>
  )
}

"use client"
import { cn } from "@/libs/cn"
import { IAddress } from "@/modules/types/address"
import { Anchor, Group, Radio } from "@mantine/core"
import React from "react"

interface AddressListProps {
  addresses: IAddress[]
  handleAddNewAddress: () => void
  onEdit: (address: IAddress) => void
  onRemove: (addressId: string) => void
  setSelectedAddress: (address: IAddress) => void
  selectedAddress: IAddress | null
}

export const AddressList: React.FC<AddressListProps> = ({
  addresses,
  onEdit,
  onRemove,
  handleAddNewAddress,
  setSelectedAddress,
  selectedAddress,
}) => {
  return (
    <Radio.Group
      value={selectedAddress?.id}
      onChange={(value) => {
        const address = addresses.find((address) => address?.id === value)
        if (address) setSelectedAddress(address)
      }}
    >
      <Group className='border p-3 rounded'>
        <p className='font-semibold mb-2 border-b w-full pb-2'>Addresses</p>
        {addresses?.map((address) => (
          <AddressItem
            key={address.id}
            address={address}
            selectedAddress={selectedAddress}
            onEdit={onEdit}
            onRemove={onRemove}
            setSelectedAddress={setSelectedAddress}
          />
        ))}
        <Anchor onClick={handleAddNewAddress} className='text-sm'>
          Add new address
        </Anchor>
      </Group>
    </Radio.Group>
  )
}

interface AddressItemProps {
  address: IAddress
  selectedAddress: IAddress | null
  onEdit: (address: IAddress) => void
  onRemove: (addressId: string) => void
  setSelectedAddress: (address: IAddress) => void
}

const AddressItem: React.FC<AddressItemProps> = ({
  address,
  selectedAddress,
  onEdit,
  onRemove,
  setSelectedAddress,
}) => {
  return (
    <div className='flex items-center justify-between w-full'>
      <Radio.Card
        checked={address.id === selectedAddress?.id}
        onClick={() => setSelectedAddress(address)}
        className={cn(
          "flex p-2 gap-2 border-transparent justify-between items-center",
          {
            "border-primary bg-pink-50": address.id === selectedAddress?.id,
          }
        )}
      >
        <div className='flex gap-2'>
          <Radio.Indicator />
          <div className='text-sm flex gap-1'>
            <strong>{`${address.firstName} ${address.lastName}${
              address.isDefault ? " (Default)" : ""
            }`}</strong>
            ,{address.street && <span>{address.street},</span>}
            {address.state && <span>{address.state},</span>}
            <span>{`${address.city}, ${address.zipCode || ""}`}</span>
            <span>{address.countryCode}</span>
            <span>{address.phone}</span>
          </div>
        </div>
        <div>
          <Anchor size='sm' onClick={() => onEdit(address)}>
            Edit
          </Anchor>
          <Anchor
            size='sm'
            className='ml-2'
            onClick={() => onRemove(address.id)}
          >
            Remove
          </Anchor>
        </div>
      </Radio.Card>
    </div>
  )
}

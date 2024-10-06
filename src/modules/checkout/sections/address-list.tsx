"use client"
import { IAddress } from "@/modules/types/address"
import { Anchor, Button, Group, Radio, Text } from "@mantine/core"

export const AddressList = ({
  addresses,
  onEdit,
  onRemove,
  handleAddNewAddress,
  setSelectedAddress,
  selectedAddress,
}: {
  addresses: IAddress[]
  handleAddNewAddress: () => void
  onEdit: (address: IAddress) => void
  onRemove: (addressId: string) => void
  setSelectedAddress: (address: IAddress) => void
  selectedAddress: IAddress | null
}) => {
  return (
    <>
      <Radio.Group
        value={selectedAddress?.id}
        onChange={(value) => {
          const address = addresses.find((address) => address?.id === value)
          setSelectedAddress(address as IAddress)
        }}
      >
        <Group>
          {addresses?.map((address) => {
            if (!address) return null
            return (
              <div
                key={address?.id}
                className='flex items-center justify-between w-full'
              >
                <Radio
                  value={address?.id}
                  label={
                    <div className='text-sm flex flex-col gap-1'>
                      <Text>{`${address?.firstName} ${address?.lastName}${
                        address?.isDefault ? " (Default)" : ""
                      }`}</Text>
                      {address?.street && <Text>{address?.street}</Text>}
                      {address?.state && <Text>{address?.state}</Text>}
                      <Text>{`${address?.city}, ${
                        address?.zipCode ? address?.zipCode : ""
                      }`}</Text>
                      <Text>{address?.countryCode}</Text>
                      <Text>{address?.phone}</Text>
                    </div>
                  }
                />
                <div>
                  <Anchor size='sm' onClick={() => onEdit(address)}>
                    Edit
                  </Anchor>
                  <Anchor
                    size='sm'
                    className='ml-2'
                    onClick={() => onRemove(address?.id)}
                  >
                    Remove
                  </Anchor>
                </div>
              </div>
            )
          })}
        </Group>
      </Radio.Group>
      <Button onClick={handleAddNewAddress} className='mt-4'>
        Add shipping address
      </Button>
    </>
  )
}

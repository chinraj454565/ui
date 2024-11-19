import { cn } from "@/libs/cn"
import { IAddress } from "@/modules/types/address"
import { Anchor, Radio } from "@mantine/core"
import React from "react"

interface AddressItemProps {
  address: IAddress
  selectedAddress: IAddress | null
  onEdit: (address: IAddress) => void
  onRemove: (addressId: string) => void
}

export const AddressItem: React.FC<AddressItemProps> = ({
  address,
  selectedAddress,
  onEdit,
  onRemove,
}) => {
  return (
    <div className='flex items-center justify-between w-full'>
      <Radio.Card
        value={address.id}
        className={cn(
          "flex p-2 gap-2 border-transparent justify-between items-center w-full transition-colors hover:bg-gray-50",
          "data-[checked=true]:border-primary data-[checked=true]:bg-pink-50 data-[checked=true]:hover:bg-pink-50"
        )}
      >
        <div className='flex gap-2'>
          <Radio.Indicator />
          <address className='text-sm flex gap-1 not-italic'>
            <strong>{`${address.firstName} ${address.lastName}${
              address.isDefault ? " (Default)" : ""
            }`}</strong>
            {[
              address.street,
              address.state,
              `${address.city}${address.zipCode ? `, ${address.zipCode}` : ""}`,
              address.countryCode,
              address.phone,
            ]
              .filter(Boolean)
              .map((part, index) => (
                <span key={index}>
                  {part}
                  {index !== 4 && ","}
                </span>
              ))}
          </address>
        </div>
        <div className='flex gap-2'>
          <Anchor
            size='sm'
            onClick={(e) => {
              e.preventDefault()
              onEdit(address)
            }}
          >
            Edit
          </Anchor>
          <Anchor
            size='sm'
            onClick={(e) => {
              e.preventDefault()
              onRemove(address.id)
            }}
          >
            Remove
          </Anchor>
        </div>
      </Radio.Card>
    </div>
  )
}

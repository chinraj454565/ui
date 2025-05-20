"use client"

import { Anchor, Text } from "@mantine/core"
import { useState, type FC } from "react"

import { modals } from "@/modules/common/components/modal-manager"
import { IAddress } from "@/modules/types/address"
import AddressForm from "../forms/address/form"
import { useDeleteAddressMutation } from "../mutations/use-delete-address"
interface AddressItemProps {
  address?: IAddress
}

const AddressItem: FC<AddressItemProps> = ({ address }) => {
  const deleteMutation = useDeleteAddressMutation()
  const [onEdit, setOnEdit] = useState(false)
  return (
    <>
      <div className='flex justify-between py-5 '>
        <div className='text-sm flex flex-col gap-1'>
          <span>{`${address?.firstName} ${address?.lastName}`}</span>
          <span>{address?.street}</span>
          <span>{`${address?.city}, ${address?.state} ${address?.zipCode}`}</span>
          <span>{`${address?.countryCode}`}</span>
          <span>{address?.phone}</span>
          {address?.isDefault && (
            <span className='text-gray-500'>Default shipping address</span>
          )}
        </div>

        <div className='flex gap-2 items-start'>
          <Anchor size='sm' onClick={() => setOnEdit(true)}>
            Edit
          </Anchor>
          <Anchor
            size='sm'
            onClick={() =>
              modals.openConfirmModal({
                title: "Remove address",
                children: (
                  <Text>Are you sure you want to remove this address?</Text>
                ),
                labels: { confirm: "Remove", cancel: "Cancel" },
                onConfirm: () => deleteMutation.mutate(address?.id!!),
              })
            }
          >
            Remove
          </Anchor>
        </div>
      </div>
      {onEdit && (
        <div className='py-3'>
          <AddressForm
            address={address}
            onCancel={() => setOnEdit(false)}
            onSuccess={() => setOnEdit(false)}
          />
        </div>
      )}
    </>
  )
}

export default AddressItem

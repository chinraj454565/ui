"use client"
import { api } from "@/api"
import AddressForm from "@/modules/account/forms/address/form"
import useAddresses from "@/modules/account/queries/use-addresses"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { IAddress } from "@/modules/types/address"
import { ICart } from "@/modules/types/cart"
import { Anchor, Box, Button, Text, Title } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import React, { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { AddressList } from "./address-list"

interface ShippingDetailProps {
  cart: ICart
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
  const [isEditing, setIsEditing] = useState(false)
  const { setShippingAddressId } = useCartManager()
  const { data: addresses } = useAddresses()
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false)
  const [showAddressList, setShowAddressList] = useState(false)
  const [selectedAddress, setSelectedAddress] = useState<
    IAddress | undefined | null
  >(null)

  useEffect(() => {
    const defaultAddress = addresses?.data?.data?.find(
      (address) => address.isDefault
    )
    if (defaultAddress) {
      setSelectedAddress(defaultAddress)
      setShippingAddressId(defaultAddress.id)
    } else {
      setShowAddressList(true)
    }
  }, [addresses?.data?.data])

  const handleClose = () => {
    setIsEditing(false)
    setIsAddingNewAddress(false)
  }

  const handleEdit = (address: IAddress) => {
    setSelectedAddress(address)

    setIsEditing(true)
  }

  const queryClient = useQueryClient()

  const deleteAddressMutation = useMutation({
    mutationFn: (addressId: string) => api.customer.deleteAddress(addressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
    },
  })

  const handleRemove = (addressId: string) => {
    deleteAddressMutation.mutate(addressId)
  }

  const handleAddNewAddress = () => {
    // setIsEditing(true);
    setIsAddingNewAddress(true)
  }

  const renderShippingAddress = () => {
    return (
      <div className='flex items-center justify-between'>
        <div className='text-sm flex flex-col gap-1'>
          <Text>{`${selectedAddress?.firstName} ${selectedAddress?.lastName}`}</Text>
          {selectedAddress?.street && <Text>{selectedAddress?.street}</Text>}
          {selectedAddress?.city && <Text>{selectedAddress?.city}</Text>}
          <Text>{`${selectedAddress?.city}, ${
            selectedAddress?.countryCode ? selectedAddress?.countryCode : ""
          } ${selectedAddress?.zipCode}`}</Text>
          <Text>{selectedAddress?.phone}</Text>
        </div>
        <Anchor size='sm' onClick={() => setShowAddressList(true)}>
          Change
        </Anchor>
      </div>
    )
  }

  const updateCartMutation = useMutation({
    mutationFn: (addressId: string) =>
      api.cart.updateCartById(cart.id, {
        shipping_address_id: addressId,
      }),
    onSuccess: (response) => {
      toast.success("Shipping address updated successfully.")
      queryClient.invalidateQueries({ queryKey: ["cart"] })

      setShowAddressList(false)
    },
  })

  const handleSaveAndContinue = () => {
    if (selectedAddress?.id) {
      setShippingAddressId(selectedAddress.id)
      updateCartMutation.mutate(selectedAddress.id)
      setShowAddressList(false)
    }
  }

  return (
    <Box>
      <Title order={2} mb='md'>
        Shipping Address
      </Title>
      {isEditing || isAddingNewAddress ? (
        <AddressForm
          address={
            isAddingNewAddress ? undefined : (selectedAddress as IAddress)
          }
          onCancel={handleClose}
          onSuccess={handleClose}
        />
      ) : showAddressList ? (
        <div className=''>
          <AddressList
            addresses={addresses?.data?.data as IAddress[]}
            onEdit={handleEdit}
            onRemove={handleRemove}
            setSelectedAddress={setSelectedAddress}
            handleAddNewAddress={handleAddNewAddress}
            selectedAddress={
              isAddingNewAddress ? null : (selectedAddress as IAddress)
            }
          />

          <Button onClick={handleSaveAndContinue} className='mt-4 block'>
            Save & Continue
          </Button>
        </div>
      ) : (
        renderShippingAddress()
      )}
    </Box>
  )
}

export default ShippingDetail

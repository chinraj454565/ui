"use client"
import { api } from "@/api"
import { IApiResponse } from "@/api/types"
import { IAddress, ICart } from "@/modules/types/cart"
import { Anchor, Box, Button, Text, Title } from "@mantine/core"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import React, { useEffect, useState } from "react"
import { toast } from "react-toastify"
import ShippingAddressForm from "../forms/address/form"
import { AddressList } from "./address-list"

interface ShippingDetailProps {
  cart: ICart
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false)
  const [showAddressList, setShowAddressList] = useState(false)
  const [selectedAddress, setSelectedAddress] = useState<
    IAddress | undefined | null
  >(cart?.shippingAddress)

  const { data: customerResponse } = useQuery({
    queryKey: ["customer"],
    queryFn: () => api.customer.getCurrentCustomer(),
  })

  const handleClose = () => {
    setIsEditing(false)
    setIsAddingNewAddress(false)
  }

  useEffect(() => {
    console.log("selectedAddress in useEffect", selectedAddress)
  }, [selectedAddress])

  const handleEdit = (address: IAddress) => {
    console.log("address", address)
    setSelectedAddress(address)
    setIsEditing(true)
  }

  const queryClient = useQueryClient()

  const deleteAddressMutation = useMutation({
    mutationFn: (addressId: string) => api.customer.deleteAddress(addressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customer"] })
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
    console.log("cart?.shippingAddres in func", cart?.shippingAddress)
    return (
      <div className='flex items-center justify-between'>
        <div className='text-sm flex flex-col gap-1'>
          <Text>{`${cart?.shippingAddress?.firstName} ${cart?.shippingAddress?.lastName}`}</Text>
          {cart?.shippingAddress?.address1 && (
            <Text>{cart?.shippingAddress?.address1}</Text>
          )}
          {cart?.shippingAddress?.address2 && (
            <Text>{cart?.shippingAddress?.address2}</Text>
          )}
          <Text>{`${cart?.shippingAddress?.city}, ${
            cart?.shippingAddress?.province
              ? cart?.shippingAddress?.province
              : ""
          } ${cart?.shippingAddress?.postalCode}`}</Text>
          <Text>{cart?.shippingAddress?.phone}</Text>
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
      queryClient.setQueryData(
        ["cart", customerResponse?.data?.data?.id],
        (oldData: AxiosResponse<IApiResponse<ICart>> | undefined) => {
          return {
            ...oldData,
            data: {
              data: response?.data?.data,
            },
          } as AxiosResponse<IApiResponse<ICart>>
        }
      )
      console.log("cart?.shippingAddress in queryClient func", response)
      setShowAddressList(false)
    },
  })

  const handleSaveAndContinue = () => {
    console.log("selectedAddress", selectedAddress)
    if (selectedAddress?.id) {
      updateCartMutation.mutate(selectedAddress.id)
    }
  }

  console.log("cart shipping address in render", cart?.shippingAddress)

  return (
    <Box>
      <Title order={2} mb='md'>
        Shipping Address
      </Title>
      {isEditing || isAddingNewAddress ? (
        <ShippingAddressForm
          selectedAddress={
            isAddingNewAddress ? null : (selectedAddress as IAddress)
          }
          onClose={handleClose}
          cartId={cart?.id as string}
        />
      ) : showAddressList ? (
        <div className=''>
          <AddressList
            addresses={customerResponse?.data?.data?.addresses as IAddress[]}
            onEdit={handleEdit}
            onRemove={handleRemove}
            setSelectedAddress={setSelectedAddress}
            handleAddNewAddress={handleAddNewAddress}
            selectedAddress={
              isAddingNewAddress ? null : (selectedAddress as IAddress)
            }
          />
          <div className='mt-4'>
            <Text>Ship to FedEx Pickup Location</Text>
            <Anchor size='sm'>Select a location near you</Anchor>
          </div>
          <Button onClick={handleSaveAndContinue} className='mt-4'>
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

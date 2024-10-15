"use client"
import AddressForm from "@/modules/account/forms/address/form"
import useAddresses from "@/modules/account/queries/use-addresses"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { IAddress } from "@/modules/types/address"
import { ICart } from "@/modules/types/cart"
import { Anchor, Box, Text } from "@mantine/core"
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { AddressList } from "./address-list"

interface ShippingDetailProps {
  cart: ICart
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
  const {
    handleAddressSelection,
    removeAddress,
    updateCartShippingAddress,
    setAddressValid,
  } = useCartManager()
  const { data: addresses } = useAddresses()

  const [selectedAddress, setSelectedAddress] = useState<IAddress | null>(null)
  const [showAddressList, setShowAddressList] = useState(false)
  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false)
  const initialSetupDone = useRef(false)

  const defaultAddress = useMemo(
    () => addresses?.data?.data?.find((address) => address.isDefault),
    [addresses?.data?.data]
  )

  const cartShippingAddress = useMemo(
    () =>
      addresses?.data?.data?.find(
        (address) => address.id === cart.shippingAddressId
      ),
    [addresses?.data?.data, cart.shippingAddressId]
  )

  useEffect(() => {
    if (!initialSetupDone.current && addresses?.data?.data) {
      if (cartShippingAddress) {
        setSelectedAddress(cartShippingAddress)
        setAddressValid(true)
        setShowAddressList(false)
      } else if (defaultAddress) {
        setSelectedAddress(defaultAddress)
        updateCartShippingAddress.mutate(defaultAddress.id)
        setAddressValid(true)
        setShowAddressList(false)
      } else if (addresses.data.data.length > 0) {
        setShowAddressList(true)
        setAddressValid(false)
      } else {
        setIsAddingOrEditing(true)
      }
      initialSetupDone.current = true
    }
  }, [
    cartShippingAddress,
    defaultAddress,
    addresses?.data?.data,
    updateCartShippingAddress,
    setAddressValid,
  ])

  const handleLocalAddressSelection = useCallback(
    (address: IAddress) => {
      setSelectedAddress(address)
      handleAddressSelection(address)
      setShowAddressList(false)
    },
    [handleAddressSelection]
  )

  const renderShippingAddress = useMemo(
    () => (
      <div className='flex items-center justify-between'>
        <div className='text-sm flex flex-col gap-1'>
          <Text>{`${selectedAddress?.firstName} ${selectedAddress?.lastName}`}</Text>
          {selectedAddress?.street && <Text>{selectedAddress.street}</Text>}
          <Text>{`${selectedAddress?.city}, ${
            selectedAddress?.countryCode || ""
          } ${selectedAddress?.zipCode}`}</Text>
          <Text>{selectedAddress?.phone}</Text>
        </div>
        <Anchor size='sm' onClick={() => setShowAddressList(true)}>
          Change
        </Anchor>
      </div>
    ),
    [selectedAddress]
  )

  if (isAddingOrEditing) {
    return (
      <AddressForm
        address={selectedAddress || undefined}
        onCancel={() => {
          setIsAddingOrEditing(false)
          setShowAddressList(true)
        }}
        onSuccess={(address) => {
          handleLocalAddressSelection(address)
          setIsAddingOrEditing(false)
        }}
      />
    )
  }

  return (
    <Box className='border-b pb-5'>
      <p className='text-lg font-semibold'>Shipping Address</p>
      {showAddressList ? (
        <AddressList
          addresses={addresses?.data?.data as IAddress[]}
          onEdit={(address) => {
            setSelectedAddress(address)
            setIsAddingOrEditing(true)
          }}
          onRemove={removeAddress}
          setSelectedAddress={handleLocalAddressSelection}
          handleAddNewAddress={() => setIsAddingOrEditing(true)}
          selectedAddress={selectedAddress}
        />
      ) : (
        renderShippingAddress
      )}
    </Box>
  )
}

export default ShippingDetail

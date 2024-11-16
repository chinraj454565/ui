"use client"
import AddressForm from "@/modules/account/forms/address/form"
import useAddresses from "@/modules/account/queries/use-addresses"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { IAddress } from "@/modules/types/address"
import { ICart } from "@/modules/types/cart"
import { Anchor, Box, Text } from "@mantine/core"
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "react-toastify"
import { useCheckoutStore } from "../store/use-checkout-store"
import { AddressList } from "./address-list"

interface ShippingDetailProps {
  cart: ICart
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
  const { handleAddressSelection, removeAddress, updateCartShippingAddress } =
    useCartManager()
  const { data: addresses } = useAddresses()
  const {
    setSelectedAddress,
    setAddressValid,
    selectedAddress: storeSelectedAddress,
  } = useCheckoutStore()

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
        updateCartShippingAddress.mutate(defaultAddress.id, {
          onSuccess: () => {
            setAddressValid(true)
            setShowAddressList(false)
          },
          onError: () => {
            toast.error("Failed to set default address")
          },
        })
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
    setSelectedAddress,
  ])

  const handleLocalAddressSelection = useCallback(
    async (address: IAddress) => {
      try {
        await handleAddressSelection(address)
        setSelectedAddress(address)
        setAddressValid(true)
        setShowAddressList(false)
      } catch (error) {
        toast.error("Failed to update shipping address")
      }
    },
    [handleAddressSelection, setSelectedAddress, setAddressValid]
  )

  const handleAddressRemoval = useCallback(
    async (addressId: string) => {
      try {
        await removeAddress(addressId)
        if (storeSelectedAddress?.id === addressId) {
          setSelectedAddress(null)
          setAddressValid(false)
        }
      } catch (error) {
        toast.error("Failed to remove address")
      }
    },
    [removeAddress, storeSelectedAddress, setSelectedAddress, setAddressValid]
  )

  const renderShippingAddress = useMemo(
    () => (
      <div className='flex items-center justify-between'>
        <div className='text-sm flex flex-col gap-1'>
          <Text>{`${storeSelectedAddress?.firstName} ${storeSelectedAddress?.lastName}`}</Text>
          {storeSelectedAddress?.street && (
            <Text>{storeSelectedAddress.street}</Text>
          )}
          <Text>{`${storeSelectedAddress?.city}, ${
            storeSelectedAddress?.countryCode || ""
          } ${storeSelectedAddress?.zipCode}`}</Text>
          <Text>{storeSelectedAddress?.phone}</Text>
        </div>
        <Anchor size='sm' onClick={() => setShowAddressList(true)}>
          Change
        </Anchor>
      </div>
    ),
    [storeSelectedAddress]
  )

  if (isAddingOrEditing) {
    return (
      <AddressForm
        address={storeSelectedAddress || undefined}
        onCancel={() => {
          setIsAddingOrEditing(false)
          if (addresses?.data?.data?.length) {
            setShowAddressList(true)
          }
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
          onRemove={handleAddressRemoval}
          setSelectedAddress={handleLocalAddressSelection}
          handleAddNewAddress={() => setIsAddingOrEditing(true)}
          selectedAddress={storeSelectedAddress}
        />
      ) : (
        storeSelectedAddress && renderShippingAddress
      )}
      {!storeSelectedAddress && !showAddressList && !isAddingOrEditing && (
        <Anchor onClick={() => setIsAddingOrEditing(true)}>
          Add a shipping address
        </Anchor>
      )}
    </Box>
  )
}

export default ShippingDetail

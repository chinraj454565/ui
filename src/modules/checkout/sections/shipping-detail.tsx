"use client"
import AddressForm from "@/modules/account/forms/address/form"
import useAddresses from "@/modules/account/queries/use-addresses"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { IAddress } from "@/modules/types/address"
import { ICart } from "@/modules/types/cart"
import { Anchor, Box, Text } from "@mantine/core"
import React, { useCallback, useEffect, useMemo, useRef } from "react"
import { toast } from "react-toastify"
import { useCheckout } from "../providers/checkout-provider"
import { useCheckoutStore } from "../store/use-checkout-store"
import { AddressList } from "./address-list"

interface ShippingDetailProps {
  cart: ICart
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
  const { handleAddressSelection, removeAddress, updateCartShippingAddress } =
    useCartManager()
  const { setAddressSelected } = useCheckout()
  const { data: addresses, isLoading: isLoadingAddresses } = useAddresses()
  const {
    setSelectedAddress,
    setAddressValid,
    selectedAddress: storeSelectedAddress,
    setCurrentStep,
    setEditingAddress,
    isCreatingAddress,
    setIsCreatingAddress,
    showAddressList,
    setShowAddressList,
    setInternallyEditingAddress,
  } = useCheckoutStore()

  const [isAddingOrEditing, setIsAddingOrEditing] = React.useState(false)
  const [editAddressSelected, setEditAddressSelected] =
    React.useState<IAddress | null>(null)
  const initialSetupDone = useRef(false)

  const addressList = useMemo(
    () => addresses?.data?.data || [],
    [addresses?.data?.data]
  )

  const defaultAddress = useMemo(
    () => addressList.find((address) => address.isDefault),
    [addressList]
  )

  const cartShippingAddress = useMemo(
    () => addressList.find((address) => address.id === cart.shippingAddressId),
    [addressList, cart.shippingAddressId]
  )

  const handleInitialSetup = useCallback(() => {
    if (!addressList.length) {
      setIsAddingOrEditing(true)
      return
    }

    if (cartShippingAddress) {
      setAddressSelected(cartShippingAddress.id)
      setSelectedAddress(cartShippingAddress)
      setAddressValid(true)
      setShowAddressList(false)
      return
    }

    if (defaultAddress) {
      setAddressSelected(defaultAddress.id)
      updateCartShippingAddress
        .mutateAsync({
          addressId: defaultAddress.id,
          cartId: cart.id,
        })
        .then(() => {
          setSelectedAddress(defaultAddress)
          setAddressValid(true)
          setEditingAddress(false)
          setShowAddressList(false)
          setCurrentStep("payment")
        })
        .catch(() => toast.error("Failed to set default address"))
      return
    }

    setShowAddressList(true)
    setAddressValid(false)
  }, [
    addressList,
    cartShippingAddress,
    defaultAddress,
    cart.id,
    setAddressSelected,
    setSelectedAddress,
    setAddressValid,
    updateCartShippingAddress,
    setCurrentStep,
    setEditingAddress,
    setShowAddressList,
  ])

  useEffect(() => {
    if (!initialSetupDone.current && !isLoadingAddresses) {
      handleInitialSetup()
      initialSetupDone.current = true
    }
  }, [isLoadingAddresses, handleInitialSetup])

  const handleLocalAddressSelection = useCallback(
    async (address: IAddress) => {
      try {
        setSelectedAddress(address)
        await handleAddressSelection(address)
        setEditingAddress(false)
        setAddressValid(true)
        setShowAddressList(false)
        setInternallyEditingAddress(false)
        if (cart?.paymentMethod) {
          setCurrentStep("review")
        } else {
          setCurrentStep("payment")
        }
      } catch (error) {
        toast.error("Failed to update shipping address")
      }
    },
    [
      setSelectedAddress,
      cart?.paymentMethod,
      setAddressValid,
      setEditingAddress,
      handleAddressSelection,
      setShowAddressList,
      setInternallyEditingAddress,
      setCurrentStep,
    ]
  )

  const handleAddressRemoval = useCallback(
    async (addressId: string) => {
      try {
        await removeAddress(addressId)
        if (storeSelectedAddress?.id === addressId) {
          setSelectedAddress(null)
          setAddressValid(false)
          setShowAddressList(true)
        }
      } catch (error) {
        toast.error("Failed to remove address")
      }
    },
    [
      removeAddress,
      storeSelectedAddress,
      setSelectedAddress,
      setAddressValid,
      setShowAddressList,
    ]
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
        <Anchor
          size='sm'
          onClick={() => {
            setShowAddressList(true)
            setEditingAddress(true)
          }}
        >
          Change
        </Anchor>
      </div>
    ),
    [storeSelectedAddress, setShowAddressList, setEditingAddress]
  )

  if (isLoadingAddresses) {
    return <Box className='border-b pb-5'>Loading addresses...</Box>
  }

  if (isAddingOrEditing) {
    return (
      <AddressForm
        address={editAddressSelected || undefined}
        onCancel={() => {
          setEditAddressSelected(null)
          setEditingAddress(false)
          setIsCreatingAddress(false)
          setIsAddingOrEditing(false)
          setShowAddressList(addressList.length > 0)
        }}
        onSuccess={(address) => {
          setIsCreatingAddress(false)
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
          addresses={addressList}
          onEdit={(address) => {
            setEditingAddress(true)
            setEditAddressSelected(address)
            setIsAddingOrEditing(true)
            setIsCreatingAddress(false)
            setInternallyEditingAddress(true)
          }}
          onRemove={handleAddressRemoval}
          setSelectedAddress={handleLocalAddressSelection}
          handleAddNewAddress={() => {
            setEditingAddress(true)
            setIsAddingOrEditing(true)
            setIsCreatingAddress(true)
          }}
          selectedAddress={storeSelectedAddress}
        />
      ) : storeSelectedAddress ? (
        renderShippingAddress
      ) : (
        !isAddingOrEditing && (
          <Anchor
            onClick={() => {
              setEditingAddress(true)
              setEditAddressSelected(null)
              setIsAddingOrEditing(true)
              setIsCreatingAddress(false)
            }}
          >
            Add a shipping address
          </Anchor>
        )
      )}
    </Box>
  )
}

export default ShippingDetail

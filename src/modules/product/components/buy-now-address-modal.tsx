"use client"
import { api } from "@/api"
import useAddresses from "@/modules/account/queries/use-addresses"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import ShippingAddressForm from "@/modules/checkout/forms/address/form"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import { IAddress } from "@/modules/types/address"
import { Anchor, Button, Card, Radio, Text } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { FC, useEffect, useState } from "react"
import { toast } from "react-toastify"

interface BuyNowAddressModalProps {
  opened: boolean
  onClose: () => void
}

const BuyNowAddressModal: FC<BuyNowAddressModalProps> = ({
  opened,
  onClose,
}) => {
  const { cart } = useCartManager()
  const { data: addresses, isLoading } = useAddresses()
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  )
  const [showAddForm, setShowAddForm] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const queryClient = useQueryClient()

  // Handle mounting for SSR
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Reset form view when modal closes
  useEffect(() => {
    if (!opened) {
      setShowAddForm(false)
    }
  }, [opened])

  // Set initial selected address
  useEffect(() => {
    if (cart?.shippingAddress?.id) {
      setSelectedAddressId(cart.shippingAddress.id)
    } else if (addresses?.data?.data?.length) {
      const defaultAddress = addresses.data.data.find((addr) => addr.isDefault)
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id)
      } else if (addresses.data.data.length === 1) {
        setSelectedAddressId(addresses.data.data[0].id)
      }
    }
  }, [cart?.shippingAddress, addresses])

  const updateAddressMutation = useMutation({
    mutationFn: async (addressId: string) => {
      if (!cart?.id) throw new Error("Cart not found")
      return api.cart.updateCartById(cart.id, { shippingAddressId: addressId })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] })
      toast.success("Address updated successfully")
      onClose()
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update address")
    },
  })

  const handleConfirmAddress = () => {
    if (selectedAddressId) {
      updateAddressMutation.mutate(selectedAddressId)
    }
  }

  const handleAddNewAddress = () => {
    setShowAddForm(true)
  }

  const handleAddressFormClose = () => {
    setShowAddForm(false)
    queryClient.invalidateQueries({ queryKey: ["addresses"] })
  }

  const renderAddressSelection = () => (
    <>
      {isLoading ? (
        <div className='animate-pulse space-y-3'>
          {[1, 2, 3].map((i) => (
            <div key={i} className='h-16 bg-gray-100 rounded-lg'></div>
          ))}
        </div>
      ) : addresses?.data?.data && addresses.data.data.length > 0 ? (
        <>
          <Radio.Group
            value={selectedAddressId}
            onChange={setSelectedAddressId}
            className='space-y-3'
          >
            {addresses.data.data.map((address: IAddress) => (
              <Card
                key={address.id}
                withBorder
                className={`p-3 cursor-pointer transition-colors ${
                  selectedAddressId === address.id
                    ? "border-primary bg-pink-50"
                    : "hover:bg-gray-50"
                }`}
                onClick={() => setSelectedAddressId(address.id)}
              >
                <div className='flex items-start gap-3'>
                  <Radio value={address.id} className='mt-1' color='primary' />
                  <div className='flex-1'>
                    <div className='flex items-center gap-2'>
                      <Text size='sm' fw={500}>
                        {address.firstName} {address.lastName}
                      </Text>
                      {address.isDefault && (
                        <span className='text-xs bg-green-100 text-green-700 px-2 py-1 rounded'>
                          Default
                        </span>
                      )}
                    </div>
                    <Text size='xs' c='dimmed' mt='xs'>
                      {address.street}
                    </Text>
                    <Text size='xs' c='dimmed'>
                      {address.city}, {address.state} {address.zipCode}
                    </Text>
                    <Text size='xs' c='dimmed'>
                      Phone: {address.phone}
                    </Text>
                  </div>
                </div>
              </Card>
            ))}
          </Radio.Group>

          <div className='flex items-center justify-center pt-2'>
            <Anchor
              onClick={handleAddNewAddress}
              size='sm'
              c='primary'
              className='cursor-pointer'
            >
              + Add new address
            </Anchor>
          </div>

          <div className='flex gap-3 pt-4'>
            <Button variant='outline' onClick={onClose} className='flex-1'>
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAddress}
              disabled={!selectedAddressId}
              loading={updateAddressMutation.isPending}
              className='flex-1'
              color='primary'
            >
              Use this address
            </Button>
          </div>
        </>
      ) : (
        <div className='text-center py-8'>
          <Text size='sm' c='dimmed' mb='md'>
            No addresses found
          </Text>
          <Button onClick={handleAddNewAddress} color='primary'>
            Add your first address
          </Button>
        </div>
      )}
    </>
  )

  const renderAddressForm = () => (
    <>
      <Button
        variant='subtle'
        size='xs'
        onClick={() => setShowAddForm(false)}
        className='mb-4'
        color='primary'
      >
        ← Back to addresses
      </Button>

      <ShippingAddressForm
        selectedAddress={null}
        cartId={cart?.id || ""}
        onClose={handleAddressFormClose}
        onSuccess={(address) => {
          setSelectedAddressId(address.id)
          setShowAddForm(false)
          queryClient.invalidateQueries({ queryKey: ["addresses"] })
        }}
      />
    </>
  )

  if (!isMounted) return null

  // Use ResponsiveModal for both mobile and desktop with nested support

  return (
    <ResponsiveModal
      opened={opened}
      onClose={onClose}
      nested={true}
      title={showAddForm ? "Add New Address" : "Select Delivery Address"}
      classNames={{
        title: "text-lg font-semibold",
        header: "border-b pb-4",
      }}
    >
      <div className='space-y-4'>
        {showAddForm ? renderAddressForm() : renderAddressSelection()}
      </div>
    </ResponsiveModal>
  )
}

export default BuyNowAddressModal

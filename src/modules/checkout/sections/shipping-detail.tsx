"use client";
import AddressForm from "@/modules/account/forms/address/form";
import useAddresses from "@/modules/account/queries/use-addresses";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { IAddress } from "@/modules/types/address";
import { ICart } from "@/modules/types/cart";
import { Anchor, Box, Card, Text } from "@mantine/core";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { toast } from "react-toastify";
import { useCheckout } from "../providers/checkout-provider";
import { useCheckoutStore } from "../store/use-checkout-store";
import { AddressList } from "./address-list";
import AddressWarning from "../components/address-warning";

interface ShippingDetailProps {
  cart: ICart;
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
  const { handleAddressSelection, removeAddress, updateCartShippingAddress } =
    useCartManager();
  const { setAddressSelected } = useCheckout();
  const { data: addresses, isLoading: isLoadingAddresses } = useAddresses();
  const {
    setSelectedAddress,
    setAddressValid,
    selectedAddress: storeSelectedAddress,
    setCurrentStep,
    setEditingAddress,
    setIsCreatingAddress,
    showAddressList,
    setShowAddressList,
    setInternallyEditingAddress,
  } = useCheckoutStore();

  const [isAddingOrEditing, setIsAddingOrEditing] = React.useState(false);
  const [editAddressSelected, setEditAddressSelected] =
    React.useState<IAddress | null>(null);
  const initialSetupDone = useRef(false);

  const addressList = useMemo(
    () => addresses?.data?.data || [],
    [addresses?.data?.data]
  );

  const defaultAddress = useMemo(
    () => addressList.find((address) => address.isDefault),
    [addressList]
  );

  const cartShippingAddress = useMemo(
    () => addressList.find((address) => address.id === cart.shippingAddressId),
    [addressList, cart.shippingAddressId]
  );

  const handleInitialSetup = useCallback(() => {
    console.log("handleInitialSetup - Starting initial setup");
    console.log(
      "handleInitialSetup - Address list length:",
      addressList.length
    );
    console.log(
      "handleInitialSetup - Cart shipping address:",
      cartShippingAddress?.id
    );
    console.log("handleInitialSetup - Default address:", defaultAddress?.id);
    console.log("handleInitialSetup - Cart ID:", cart.id);

    if (!addressList.length) {
      console.log(
        "handleInitialSetup - No addresses found, showing add address form"
      );
      setIsAddingOrEditing(true);
      return;
    }

    if (cartShippingAddress) {
      console.log(
        "handleInitialSetup - Using cart's shipping address:",
        cartShippingAddress.id
      );
      setAddressSelected(cartShippingAddress.id);
      setSelectedAddress(cartShippingAddress);
      setAddressValid(true);
      setShowAddressList(false);
      return;
    }

    // Auto-select if there's only one address
    if (addressList.length === 1) {
      const singleAddress = addressList[0];
      console.log(
        "handleInitialSetup - Only one address available, auto-selecting:",
        singleAddress.id
      );
      setAddressSelected(singleAddress.id);

      if (!cart.id || cart.id === "undefined") {
        console.error("handleInitialSetup - Invalid cart ID:", cart.id);
        setShowAddressList(true);
        return;
      }

      console.log("handleInitialSetup - Updating cart with single address");
      updateCartShippingAddress
        .mutateAsync({
          addressId: singleAddress.id,
          cartId: cart.id,
        })
        .then((response) => {
          console.log(
            "handleInitialSetup - Single address set successfully:",
            response
          );
          setSelectedAddress(singleAddress);
          setAddressValid(true);
          setEditingAddress(false);
          setShowAddressList(false);
          setCurrentStep("payment");
        })
        .catch((error) => {
          console.error(
            "handleInitialSetup - Failed to set single address:",
            error
          );
          // Silent failure - just show address list
          setShowAddressList(true);
        });
      return;
    }

    if (defaultAddress) {
      console.log(
        "handleInitialSetup - Using default address:",
        defaultAddress.id
      );
      setAddressSelected(defaultAddress.id);

      if (!cart.id || cart.id === "undefined") {
        console.error("handleInitialSetup - Invalid cart ID:", cart.id);
        setShowAddressList(true);
        return;
      }

      console.log("handleInitialSetup - Updating cart with default address");
      updateCartShippingAddress
        .mutateAsync({
          addressId: defaultAddress.id,
          cartId: cart.id,
        })
        .then((response) => {
          console.log(
            "handleInitialSetup - Default address set successfully:",
            response
          );
          setSelectedAddress(defaultAddress);
          setAddressValid(true);
          setEditingAddress(false);
          setShowAddressList(false);
          setCurrentStep("payment");
        })
        .catch((error) => {
          console.error(
            "handleInitialSetup - Failed to set default address:",
            error
          );
          setShowAddressList(true);
        });
      return;
    }

    console.log(
      "handleInitialSetup - Multiple addresses available, showing address list"
    );
    setShowAddressList(true);
    setAddressValid(false);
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
  ]);

  useEffect(() => {
    if (!initialSetupDone.current && !isLoadingAddresses) {
      handleInitialSetup();
      initialSetupDone.current = true;
    }
  }, [isLoadingAddresses, handleInitialSetup]);

  const handleLocalAddressSelection = useCallback(
    async (address: IAddress) => {
      console.log(
        "handleLocalAddressSelection - Selected address:",
        address.id
      );

      try {
        if (!cart?.id) {
          console.error("handleLocalAddressSelection - No cart ID available");
          toast.error(
            "Cannot update shipping address: cart information is missing"
          );
          return;
        }

        console.log(
          "handleLocalAddressSelection - Setting selected address and updating cart"
        );
        setSelectedAddress(address);

        console.log(
          "handleLocalAddressSelection - Calling handleAddressSelection with cart ID:",
          cart.id
        );
        await handleAddressSelection(address);

        setEditingAddress(false);
        setAddressValid(true);
        setShowAddressList(false);
        setInternallyEditingAddress(false);

        if (cart?.paymentMethod) {
          console.log(
            "handleLocalAddressSelection - Payment method exists, moving to review step"
          );
          setCurrentStep("review");
        } else {
          console.log(
            "handleLocalAddressSelection - No payment method, moving to payment step"
          );
          setCurrentStep("payment");
        }
      } catch (error) {
        console.error(
          "handleLocalAddressSelection - Error updating address:",
          error
        );
        toast.error("Failed to update shipping address");
      }
    },
    [
      cart?.id,
      cart?.paymentMethod,
      setSelectedAddress,
      setAddressValid,
      setEditingAddress,
      handleAddressSelection,
      setShowAddressList,
      setInternallyEditingAddress,
      setCurrentStep,
    ]
  );

  const handleAddressRemoval = useCallback(
    async (addressId: string) => {
      try {
        await removeAddress(addressId);
        if (storeSelectedAddress?.id === addressId) {
          setSelectedAddress(null);
          setAddressValid(false);
          setShowAddressList(true);
        }
      } catch (error) {
        toast.error("Failed to remove address");
      }
    },
    [
      removeAddress,
      storeSelectedAddress,
      setSelectedAddress,
      setAddressValid,
      setShowAddressList,
    ]
  );

  const renderShippingAddress = useMemo(
    () => (
      <div className="flex items-center justify-between">
        <div className="text-sm flex flex-col gap-1">
          <Text>{`${storeSelectedAddress?.firstName} ${storeSelectedAddress?.lastName}`}</Text>
          {storeSelectedAddress?.street && (
            <Text>
              {"Shipping Address: " +
                storeSelectedAddress.street +
                ", " +
                storeSelectedAddress?.city +
                ", " +
                storeSelectedAddress?.state +
                ", " +
                storeSelectedAddress?.zipCode}
            </Text>
          )}

          <Text>{"Contact: " + storeSelectedAddress?.phone}</Text>
        </div>
      </div>
    ),
    [storeSelectedAddress]
  );

  if (isLoadingAddresses) {
    return <Box className="border-b pb-5">Loading addresses...</Box>;
  }

  if (isAddingOrEditing) {
    return (
      <AddressForm
        address={editAddressSelected || undefined}
        onCancel={() => {
          setEditAddressSelected(null);
          setEditingAddress(false);
          setIsCreatingAddress(false);
          setIsAddingOrEditing(false);
          setShowAddressList(addressList.length > 0);
        }}
        onSuccess={(address) => {
          setIsCreatingAddress(false);
          handleLocalAddressSelection(address);
          setIsAddingOrEditing(false);
        }}
      />
    );
  }

  return (
    <Card className="border pb-5">
      <AddressWarning />
      {!showAddressList && (
        <div className="flex justify-between">
          <p className="text-lg font-semibold">Details</p>
          <Anchor
            size="md"
            onClick={() => {
              setShowAddressList(true);
              setEditingAddress(true);
            }}
          >
            Add/Update Address
          </Anchor>
        </div>
      )}
      {showAddressList ? (
        <>
          <AddressList
            addresses={addressList}
            onEdit={(address) => {
              setEditingAddress(true);
              setEditAddressSelected(address);
              setIsAddingOrEditing(true);
              setIsCreatingAddress(false);
              setInternallyEditingAddress(true);
            }}
            onRemove={handleAddressRemoval}
            setSelectedAddress={handleLocalAddressSelection}
            handleAddNewAddress={() => {
              setEditingAddress(true);
              setIsAddingOrEditing(true);
              setIsCreatingAddress(true);
            }}
            selectedAddress={storeSelectedAddress}
          />
        </>
      ) : storeSelectedAddress ? (
        renderShippingAddress
      ) : (
        !isAddingOrEditing && (
          <Anchor
            onClick={() => {
              setEditingAddress(true);
              setEditAddressSelected(null);
              setIsAddingOrEditing(true);
              setIsCreatingAddress(false);
            }}
          >
            Add a shipping address
          </Anchor>
        )
      )}
    </Card>
  );
};

export default ShippingDetail;

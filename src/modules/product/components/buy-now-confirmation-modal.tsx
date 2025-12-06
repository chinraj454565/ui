"use client";
import { api } from "@/api";
import { IApiError } from "@/api/types/index";
import { getInitialReferral } from "@/libs/referral-parser";
import useAddresses from "@/modules/account/queries/use-addresses";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import ResponsiveModal from "@/modules/common/components/responsive-modal";
import { Button, Card, Text } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FC, useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import BuyNowAddressModal from "./buy-now-address-modal";
import BuyNowConfirmationSkeleton from "./buy-now-confirmation-skeleton";
import { TbChevronRight } from "react-icons/tb";

interface BuyNowConfirmationModalProps {
  opened: boolean;
  onClose: () => void;
  onBack: () => void;
}

const BuyNowConfirmationModal: FC<BuyNowConfirmationModalProps> = ({
  opened,
  onClose,
  onBack,
}) => {
  const { cart, isLoading: isCartLoading } = useCartManager();
  const { data: addresses, isLoading: isAddressesLoading } = useAddresses();
  const [addressModalOpened, setAddressModalOpened] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleAddressSelection = useCallback(
    async (address: any) => {
      try {
        if (cart?.id) {
          await api.cart.updateCartById(cart.id, {
            shippingAddressId: address.id,
          });
          queryClient.invalidateQueries({ queryKey: ["cart"] });
        }
      } catch (error) {
        console.error("Failed to update address:", error);
        toast.error("Failed to update address");
      }
    },
    [cart?.id, queryClient],
  );

  useEffect(() => {
    if (addresses?.data?.data && !cart?.shippingAddress) {
      const addressList = addresses.data.data;

      const defaultAddress = addressList.find((addr) => addr.isDefault);
      if (defaultAddress) {
        handleAddressSelection(defaultAddress);
        return;
      }

      if (addressList.length === 1) {
        handleAddressSelection(addressList[0]);
      }
    }
  }, [addresses, cart?.shippingAddress, handleAddressSelection]);

  const completeCartMutation = useMutation({
    mutationFn: (cartId: string) =>
      api.cart.completeCart(cartId, {
        orderNote: "",
        referral: getInitialReferral() || document.referrer || undefined,
        userAgent: navigator.userAgent || undefined,
      }),
    onSuccess: (response) => {
      toast.success("Order placed successfully");
      onClose();

      if (response?.data?.data?.paymentUrl) {
        setRedirecting(true);
        router.push(response?.data?.data?.paymentUrl);
        setTimeout(() => {
          setRedirecting(false);
        }, 5000);
        return;
      }

      const responseData = response?.data?.data as any;
      if (responseData?.orderId && responseData?.isZeroTotal) {
        setRedirecting(true);
        router.push(`/order/success/${responseData.orderId}`);
        setTimeout(() => {
          setRedirecting(false);
        }, 3000);
        return;
      }
    },
    onError: (error) => {
      console.error("Error completing cart:", error);
      const e = error as IApiError;
      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      });
      const errorMessage = e?.response?.data?.message;
      toast.error(errorMessage || "Failed to place order. Please try again.");
    },
  });

  const handlePlaceOrder = () => {
    if (cart?.id) {
      completeCartMutation.mutate(cart.id);
    }
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const hasValidAddress = cart?.shippingAddress;
  const canPlaceOrder = hasValidAddress;

  // Show loading skeleton only when we're actually loading data
  // and don't have the essential cart information yet
  const isLoading =
    (isCartLoading && !cart?.id) || (isAddressesLoading && !addresses);

  const discountedAmount = cart?.discountTotal || 0;

  if (redirecting) {
    return (
      <ResponsiveModal opened={opened} onClose={onClose} title="">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
          <Text size="lg" fw={500}>
            Redirecting to payment page
          </Text>
          <Text size="sm" c="dimmed" mt={2}>
            Please wait while we process your request...
          </Text>
        </div>
      </ResponsiveModal>
    );
  }

  // Show skeleton while loading cart or addresses
  if (isLoading) {
    return (
      <ResponsiveModal
        opened={opened}
        onClose={onClose}
        title="Review Order"
        classNames={{
          title: "text-lg font-semibold",
          header: "border-b pb-4",
          body: "p-4",
        }}
      >
        <BuyNowConfirmationSkeleton />
      </ResponsiveModal>
    );
  }

  return (
    <>
      <ResponsiveModal
        opened={opened}
        onClose={onClose}
        title="Review Order"
        classNames={{
          title: "text-lg font-semibold",
          header: "border-b pb-4",
          body: "p-4",
        }}
      >
        df
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <Text size="sm" fw={600} c="gray.8">
                Delivery to
              </Text>

              {hasValidAddress ? (
                <Card withBorder className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <Text size="sm" fw={500}>
                        {cart.shippingAddress?.firstName}{" "}
                        {cart.shippingAddress?.lastName}
                      </Text>
                      <Text size="xs" c="dimmed" mt={2}>
                        {cart.shippingAddress?.street}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {cart.shippingAddress?.city},{" "}
                        {cart.shippingAddress?.state}{" "}
                        {cart.shippingAddress?.zipCode}
                      </Text>
                    </div>
                    <Button
                      variant="subtle"
                      size="xs"
                      color="primary"
                      onClick={() => setAddressModalOpened(true)}
                    >
                      Change address
                    </Button>
                  </div>
                </Card>
              ) : (
                <Card withBorder className="p-4 text-center">
                  <Text size="sm" c="dimmed" mb="xs">
                    No delivery address selected
                  </Text>
                  <Button
                    size="sm"
                    color="red"
                    onClick={() => setAddressModalOpened(true)}
                  >
                    Add address
                  </Button>
                </Card>
              )}
            </div>

            <div className="space-y-3">
              <Text size="sm" fw={600} c="gray.8">
                Pay with
              </Text>
              <Card withBorder className="p-4">
                <div className="flex items-center justify-between">
                  <Text size="sm" fw={500}>
                    {(cart?.total ?? 0) === 0
                      ? "Paid with rewards/coupons"
                      : "CCAvenue"}
                  </Text>
                  <Button
                    variant="subtle"
                    size="xs"
                    color="primary"
                    onClick={onBack}
                  >
                    Change payment
                  </Button>
                </div>
              </Card>
            </div>

            {discountedAmount > 0 && (
              <div className="flex text-sm font-semibold justify-between items-center">
                <p className="text-green-600">
                  You saved {formatPrice(discountedAmount)} on this order
                </p>
              </div>
            )}

            <Card withBorder className="p-4">
              <div className="flex justify-between items-center">
                <Text fw={600} size="lg">
                  Total Amount
                </Text>
                <Text fw={600} size="xl" c="primary.6">
                  {formatPrice(cart?.total || 0)}
                </Text>
              </div>
              <Text size="xs" c="dimmed" mt="xs">
                (includes tax)
              </Text>
            </Card>
          </div>

          <div className="pt-4 border-t">
            <Button
              onClick={handlePlaceOrder}
              size="lg"
              fullWidth
              color="primary"
              radius="sm"
              disabled={!canPlaceOrder}
              loading={completeCartMutation.isPending}
              classNames={{
                root: "h-[60px] px-3 w-full",
                inner: "block",
              }}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start">
                  <span className="text-base font-semibold">
                    {formatPrice(cart?.total || 0)}
                  </span>
                  <span className="text-sm font-normal">TOTAL</span>
                </div>
                <span className="text-base flex items-center gap-2 font-semibold">
                  Place Order <TbChevronRight />
                </span>
              </div>
            </Button>

            {!hasValidAddress && (
              <Text size="xs" c="red" ta="center" mt="xs">
                Please add a delivery address to continue
              </Text>
            )}
          </div>
        </div>
      </ResponsiveModal>

      <BuyNowAddressModal
        opened={addressModalOpened}
        onClose={() => setAddressModalOpened(false)}
      />
    </>
  );
};

export default BuyNowConfirmationModal;

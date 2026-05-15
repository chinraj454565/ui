"use client";
import { api } from "@/api";
import { Badge, Button, Loader, Modal, TextInput } from "@mantine/core";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FC, useState } from "react";
import { toast } from "react-toastify";
import { useCart } from "../providers/CartProvider";
import { formatMoney } from "../utils/money";

interface AvailableCouponsModalProps {
  opened: boolean;
  onClose: () => void;
  cartId?: string;
}

const AvailableCouponsModal: FC<AvailableCouponsModalProps> = ({
  opened,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [applyingCouponCode, setApplyingCouponCode] = useState<string | null>(
    null,
  );
  const queryClient = useQueryClient();
  const { cart } = useCart();

  const appliedCouponCodes = cart.appliedCoupons.map((c) => c.code);

  const { data, isLoading } = useQuery({
    queryKey: ["eligible-coupons", cart.cartId],
    queryFn: async () => {
      const response = await api.cart.getEligibleCoupons();
      return response.data?.data;
    },
    enabled: opened,
  });

  const applyCouponMutation = useMutation({
    mutationFn: async (code: string) => {
      setApplyingCouponCode(code);
      return api.cart.applyCoupon({ code });
    },
    onSuccess: () => {
      toast.success("Coupon applied successfully");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setApplyingCouponCode(null);
      onClose();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to apply coupon");
      setApplyingCouponCode(null);
    },
  });

  const eligibleCoupons = data?.eligible ?? [];
  const ineligibleCoupons = data?.ineligible ?? [];

  const matchSearch = (coupon: any) =>
    coupon.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coupon.name?.toLowerCase().includes(searchQuery.toLowerCase());

  const filteredEligible = eligibleCoupons.filter(matchSearch);
  const filteredIneligible = ineligibleCoupons.filter(matchSearch);

  const formatValue = (coupon: any) =>
    coupon.discountType === "PERCENTAGE"
      ? `${coupon.value}% OFF`
      : `${formatMoney(coupon.value)} OFF`;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Available Coupons"
      size="lg"
      centered
    >
      <div className="space-y-4">
        <TextInput
          placeholder="Search by code or name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          styles={{ input: { backgroundColor: "#F4F4F4" } }}
        />

        {isLoading && (
          <div className="flex justify-center py-8">
            <Loader />
          </div>
        )}

        {!isLoading && filteredEligible.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Available Coupons</h3>
            {filteredEligible.map((coupon) => {
              const isApplied = appliedCouponCodes.includes(coupon.code);
              return (
                <div
                  key={coupon.code}
                  className="border rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-base">{coupon.code}</p>
                        <Badge size="sm" color="green">
                          {formatValue(coupon)}
                        </Badge>
                        {isApplied && (
                          <Badge size="sm" color="blue">
                            Applied
                          </Badge>
                        )}
                        {coupon.freeShipping && (
                          <Badge size="sm" color="cyan">
                            Free Shipping
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {coupon.name}
                      </p>
                      {coupon.estimatedDiscountAmount > 0 && (
                        <p className="text-xs text-green-700 mt-1">
                          Saves {formatMoney(coupon.estimatedDiscountAmount)} on
                          this cart
                        </p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      onClick={() => applyCouponMutation.mutate(coupon.code)}
                      loading={applyingCouponCode === coupon.code}
                      disabled={isApplied || applyingCouponCode !== null}
                    >
                      {isApplied ? "Applied" : "Apply"}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!isLoading && filteredIneligible.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-gray-500">
              Not Available
            </h3>
            {filteredIneligible.map((coupon) => (
              <div
                key={coupon.code}
                className="border rounded-lg p-4 space-y-2 opacity-60"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-base">{coupon.code}</p>
                      <Badge size="sm" color="gray">
                        {formatValue(coupon)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{coupon.name}</p>
                    {coupon.reason && (
                      <p className="text-xs text-gray-500 mt-1">
                        {coupon.reason}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default AvailableCouponsModal;

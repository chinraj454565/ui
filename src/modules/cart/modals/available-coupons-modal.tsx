"use client";
import { api } from "@/api";
import {
  Button,
  Modal,
  TextInput,
  Loader,
  Badge,
  Popover,
  ActionIcon,
  Text,
} from "@mantine/core";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FC, useState } from "react";
import { toast } from "react-toastify";
import { useCart } from "../providers/CartProvider";
import { HiInformationCircle } from "react-icons/hi2";
import Link from "next/link";

interface AvailableCouponsModalProps {
  opened: boolean;
  onClose: () => void;
  cartId: string;
}

const AvailableCouponsModal: FC<AvailableCouponsModalProps> = ({
  opened,
  onClose,
  cartId,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [applyingCouponCode, setApplyingCouponCode] = useState<string | null>(
    null
  );
  const [openedPopoverId, setOpenedPopoverId] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { cart } = useCart();

  // Get applied coupon codes
  const appliedCouponCodes =
    cart?.cartDiscounts?.map((cd) => cd.discount.code) || [];

  // Fetch eligible coupons
  const { data, isLoading } = useQuery({
    queryKey: ["eligible-coupons", cartId],
    queryFn: async () => {
      const response = await api.cart.getEligibleCoupons(cartId);
      return response.data?.data;
    },
    enabled: opened && !!cartId,
  });

  // Apply coupon mutation
  const applyCouponMutation = useMutation({
    mutationFn: async (code: string) => {
      setApplyingCouponCode(code);
      return api.cart.applyCoupon({
        cartId,
        code,
      });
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

  const eligibleCoupons = data?.eligible || [];
  const ineligibleCoupons = data?.ineligible || [];

  // Filter coupons based on search query
  const filteredEligibleCoupons = eligibleCoupons.filter(
    (coupon: any) =>
      coupon.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coupon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coupon.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredIneligibleCoupons = ineligibleCoupons.filter(
    (coupon: any) =>
      coupon.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coupon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coupon.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Available Coupons"
      size="lg"
      centered
    >
      <div className="space-y-4">
        {/* Search Input */}
        <TextInput
          placeholder="Search by code or description"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          styles={{
            input: {
              backgroundColor: "#F4F4F4",
            },
          }}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-8">
            <Loader />
          </div>
        )}

        {/* Eligible Coupons */}
        {!isLoading && filteredEligibleCoupons.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Available Coupons</h3>
            {filteredEligibleCoupons.map((coupon: any) => {
              const isApplied = appliedCouponCodes.includes(coupon.code);

              return (
                <div
                  key={coupon.id}
                  className="border rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-base">{coupon.code}</p>
                        <Badge size="sm" color="green">
                          {coupon.type === "PERCENTAGE"
                            ? `${coupon.value}% OFF`
                            : `₹${coupon.value} OFF`}
                        </Badge>
                        {isApplied && (
                          <Badge size="sm" color="blue">
                            Applied
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {coupon.name}
                      </p>
                      {coupon.description && (
                        <p className="text-xs text-gray-500 mt-1">
                          {coupon.description}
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

        {/* Ineligible Coupons */}
        {!isLoading && filteredIneligibleCoupons.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-gray-500">
              Not Available
            </h3>
            {filteredIneligibleCoupons.map((coupon: any) => {
              const isAppOnly = coupon.reason === "Available on app only";

              return (
                <div
                  key={coupon.id}
                  className="border rounded-lg p-4 space-y-2 opacity-60"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-base">{coupon.code}</p>
                        {isAppOnly && (
                          <>
                            <Badge size="sm" color="violet">
                              App Only
                            </Badge>
                            <Popover
                              width={300}
                              position="top"
                              withArrow
                              withinPortal={false}
                              shadow="md"
                            >
                              <Popover.Target>
                                <ActionIcon
                                  variant="subtle"
                                  color="violet"
                                  size="sm"
                                  radius="xl"
                                >
                                  <HiInformationCircle size={18} />
                                </ActionIcon>
                              </Popover.Target>
                              <Popover.Dropdown>
                                <div className="space-y-2">
                                  <Text size="sm" fw={600}>
                                    This coupon is available on the Beauty Barn
                                    App only
                                  </Text>
                                  {coupon.description && (
                                    <Text size="xs" c="dimmed">
                                      {coupon.description}
                                    </Text>
                                  )}
                                  <Link
                                    href="/download-app"
                                    className="inline-block mt-2 text-sm font-semibold text-violet-600 hover:text-violet-700 hover:underline"
                                  >
                                    Download the app →
                                  </Link>
                                </div>
                              </Popover.Dropdown>
                            </Popover>
                          </>
                        )}
                        {coupon.type && (
                          <Badge size="sm" color="gray">
                            {coupon.type === "PERCENTAGE"
                              ? `${coupon.value}% OFF`
                              : `₹${coupon.value} OFF`}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {coupon.name}
                      </p>
                      {coupon.reason && (
                        <p className="text-xs text-gray-500 mt-1">
                          {coupon.reason}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default AvailableCouponsModal;

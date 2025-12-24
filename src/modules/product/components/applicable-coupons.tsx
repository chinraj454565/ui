"use client";

import { Text, Skeleton, Alert } from "@mantine/core";
import { useApplicableCoupons } from "../queries/use-applicable-coupons";
import { toast } from "react-toastify";
import useSetting from "@/modules/store-settings/queries/use-settings";
import CouponCard from "./coupon-card";
import CustomSwiper from "@/modules/common/components/custom-swiper";

interface ApplicableCouponsProps {
  productId: string;
}

export default function ApplicableCoupons({
  productId,
}: ApplicableCouponsProps) {
  const { data: setting, isLoading: settingLoading } = useSetting({
    key: "show_product_page_coupons",
  });
  const { coupons, isLoading, error } = useApplicableCoupons(productId);

  // Don't render if setting is disabled
  if (!settingLoading && setting?.data?.data?.value !== "true") {
    return null;
  }

  // Show skeleton while loading setting
  if (settingLoading) {
    return (
      <div className="my-4">
        <Skeleton height={20} width={150} mb="sm" />
        <div className="flex gap-3">
          <Skeleton height={100} width={240} radius="md" />
          <Skeleton height={100} width={240} radius="md" />
          <Skeleton height={100} width={240} radius="md" />
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="my-4">
        <Alert color="red" title="Unable to load coupons">
          Something went wrong while loading available coupons. Please try again
          later.
        </Alert>
      </div>
    );
  }

  // Show empty state or loading
  if (isLoading || !coupons.length) {
    return null;
  }

  const copyToClipboard = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(`Coupon code ${code} has been copied to clipboard.`);
    } catch (err) {
      toast.error("Unable to copy coupon code. Please copy it manually.");
    }
  };

  return (
    <div className="mb-2 ">
      <Text size="lg" fw={600} mb="sm">
        Available Offer
      </Text>

      <CustomSwiper
        swiperSlideProps={{ className: "w-auto" }}
        swiperOptions={{
          slidesPerView: "auto",
          spaceBetween: 12,
        }}
      >
        {coupons.map((coupon) => (
          <CouponCard
            key={coupon.id}
            coupon={coupon}
            onCopy={copyToClipboard}
          />
        ))}
      </CustomSwiper>
    </div>
  );
}

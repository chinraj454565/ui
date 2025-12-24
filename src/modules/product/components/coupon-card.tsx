"use client";

import { Card, Text, Stack } from "@mantine/core";
import { Discount } from "@/modules/types/discount";

interface CouponCardProps {
  coupon: Discount;
  onCopy: (code: string) => void;
}

export default function CouponCard({ coupon, onCopy }: CouponCardProps) {
  const getTitle = () => {
    if (coupon.freeShipping && coupon.value > 0) {
      return coupon.type === "PERCENTAGE"
        ? `${coupon.value}% OFF + Free Shipping`
        : `₹${coupon.value} OFF + Free Shipping`;
    }

    if (coupon.freeShipping) {
      return "Free Shipping";
    }

    return "Apply Coupon";
  };

  const getDiscount = () => {
    if (coupon.freeShipping && coupon.value === 0) {
      return "free shipping";
    }

    if (coupon.freeShipping && coupon.value > 0) {
      const discount =
        coupon.type === "PERCENTAGE"
          ? `${coupon.value}% off`
          : `₹${coupon.value} off`;
      return `${discount} + free shipping`;
    }

    if (coupon.type === "PERCENTAGE") {
      return `${coupon.value}% off`;
    }
    return `₹${coupon.value} off`;
  };

  const getSubtitle = () => {
    const parts = [`Use ${coupon.code} for ${getDiscount()}`];

    if (coupon.minimumOrderAmount) {
      parts.push(`Min. ₹${coupon.minimumOrderAmount}`);
    }

    return parts.join(" • ");
  };

  const getConditions = () => {
    const conditions = [];

    if (coupon.maximumOrderAmount) {
      conditions.push(`Max ₹${coupon.maximumOrderAmount}`);
    }

    if (coupon.customerLogin) {
      conditions.push("Login required");
    }

    if (coupon.usesPerCustomer) {
      conditions.push(`${coupon.usesPerCustomer} use per customer`);
    }

    return conditions.length > 0 ? conditions.join(" • ") : null;
  };

  const handleClick = () => {
    onCopy(coupon.code);
  };

  return (
    <Card
      p="sm"
      radius="md"
      withBorder
      style={{
        backgroundColor: "#F5F5F5",
        border: "none",
        cursor: "pointer",
        transition: "all 0.2s ease",
        minWidth: "220px",
      }}
      className="coupon-card"
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#EBEBEB";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "#F5F5F5";
      }}
    >
      <Stack gap={2}>
        <Text size="md" fw={600} c="#000" lh={1.2}>
          {getTitle()}
        </Text>
        <Text size="xs" c="#666" lh={1.3}>
          {getSubtitle()}
        </Text>
        {getConditions() && (
          <Text size="xs" c="#999" lh={1.3}>
            {getConditions()}
          </Text>
        )}
      </Stack>
    </Card>
  );
}

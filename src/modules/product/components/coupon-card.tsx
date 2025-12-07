"use client";

import {
  Card,
  Badge,
  Button,
  Text,
  Group,
  Stack,
  Tooltip,
} from "@mantine/core";
import { TbCopy, TbTruck, TbTag, TbPercentage, TbCoin } from "react-icons/tb";
import { Discount } from "@/modules/types/discount";
import { format } from "date-fns";

interface CouponCardProps {
  coupon: Discount;
  onCopy: (code: string) => void;
}

export default function CouponCard({ coupon, onCopy }: CouponCardProps) {
  const getDiscountIcon = () => {
    if (coupon.freeShipping) {
      return <TbTruck size={16} color="var(--mantine-color-green-6)" />;
    }
    if (coupon.type === "PERCENTAGE") {
      return <TbPercentage size={16} color="var(--mantine-color-blue-6)" />;
    }
    return <TbCoin size={16} color="var(--mantine-color-blue-6)" />;
  };

  const getDiscountLabel = () => {
    if (coupon.freeShipping && coupon.value > 0) {
      return coupon.type === "PERCENTAGE"
        ? `${coupon.value}% OFF + Free Shipping`
        : `₹${coupon.value} OFF + Free Shipping`;
    }

    if (coupon.freeShipping) {
      return "Free Shipping";
    }

    if (coupon.type === "PERCENTAGE") {
      return `${coupon.value}% OFF`;
    }

    return `₹${coupon.value} OFF`;
  };

  const getDiscountBadgeColor = () => {
    if (coupon.freeShipping) {
      return "green";
    }
    return "blue";
  };

  const handleCopy = async () => {
    await onCopy(coupon.code);
  };

  const isExpiringSoon = () => {
    if (!coupon.dateEnd) return false;
    const daysUntilExpiry = Math.ceil(
      (new Date(coupon.dateEnd).getTime() - new Date().getTime()) /
        (1000 * 60 * 60 * 24),
    );
    return daysUntilExpiry <= 7;
  };

  const getExpiryText = () => {
    if (!coupon.dateEnd) return null;

    const daysUntilExpiry = Math.ceil(
      (new Date(coupon.dateEnd).getTime() - new Date().getTime()) /
        (1000 * 60 * 60 * 24),
    );

    if (daysUntilExpiry < 0) {
      return (
        <Text size="xs" c="red">
          Expired
        </Text>
      );
    }

    if (daysUntilExpiry === 0) {
      return (
        <Text size="xs" c="red">
          Expires today
        </Text>
      );
    }

    if (daysUntilExpiry === 1) {
      return (
        <Text size="xs" c="orange">
          Expires tomorrow
        </Text>
      );
    }

    if (isExpiringSoon()) {
      return (
        <Text size="xs" c="orange">
          Expires in {daysUntilExpiry} days
        </Text>
      );
    }

    return (
      <Text size="xs" c="dimmed">
        Expires {format(new Date(coupon.dateEnd), "MMM dd, yyyy")}
      </Text>
    );
  };

  return (
    <Card
      p="sm"
      radius="md"
      withBorder
      style={{
        borderColor: coupon.freeShipping
          ? "var(--mantine-color-green-1)"
          : "var(--mantine-color-blue-1)",
        transition: "all 0.2s ease",
      }}
      className="coupon-card hover:shadow-md"
    >
      <Group justify="space-between" align="flex-start">
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Header with code and discount type */}
          <Group gap="xs" mb={8} wrap="nowrap">
            <Tooltip label={coupon.name || "No description"}>
              <Badge
                variant="light"
                color={getDiscountBadgeColor()}
                size="sm"
                leftSection={getDiscountIcon()}
                style={{ maxWidth: "150px" }}
              >
                <Text span truncate>
                  {coupon.code}
                </Text>
              </Badge>
            </Tooltip>
            <Text
              size="sm"
              fw={600}
              c={coupon.freeShipping ? "green" : "blue"}
              style={{ flexShrink: 0 }}
            >
              {getDiscountLabel()}
            </Text>
          </Group>

          {/* Coupon name/description */}
          {coupon.name && (
            <Text size="xs" c="dimmed" mb={4} lineClamp={2}>
              {coupon.name}
            </Text>
          )}

          {/* Constraints */}
          <Stack gap={2} mb={6}>
            {/* Minimum order amount */}
            {coupon.minimumOrderAmount && (
              <Group gap={4} wrap="nowrap">
                <TbTag size={12} color="var(--mantine-color-gray-5)" />
                <Text size="xs" c="dimmed">
                  Min. order: ₹{coupon.minimumOrderAmount.toLocaleString()}
                </Text>
              </Group>
            )}

            {/* Maximum order amount */}
            {coupon.maximumOrderAmount && (
              <Group gap={4} wrap="nowrap">
                <TbTag size={12} color="var(--mantine-color-gray-5)" />
                <Text size="xs" c="dimmed">
                  Max. order: ₹{coupon.maximumOrderAmount.toLocaleString()}
                </Text>
              </Group>
            )}

            {/* Customer login requirement */}
            {coupon.customerLogin && (
              <Group gap={4} wrap="nowrap">
                <TbTag size={12} color="var(--mantine-color-orange-5)" />
                <Text size="xs" c="orange">
                  Login required
                </Text>
              </Group>
            )}

            {/* Usage limits */}
            {coupon.usesPerDiscount && (
              <Text size="xs" c="dimmed">
                Limited uses: {coupon.usesPerDiscount}
              </Text>
            )}

            {coupon.usesPerCustomer && (
              <Text size="xs" c="dimmed">
                Per customer limit: {coupon.usesPerCustomer}
              </Text>
            )}
          </Stack>

          {/* Expiry information */}
          <div style={{ marginTop: "auto" }}>{getExpiryText()}</div>
        </div>

        {/* Copy button */}
        <Button
          size="xs"
          variant="outline"
          leftSection={<TbCopy size={14} />}
          onClick={handleCopy}
          style={{ flexShrink: 0 }}
        >
          Copy
        </Button>
      </Group>
    </Card>
  );
}

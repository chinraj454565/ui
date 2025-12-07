"use client";

import {
  Card,
  Badge,
  Text,
  Group,
  Stack,
  Skeleton,
  Alert,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import { FaInfoCircle, FaTag } from "react-icons/fa";
import { useApplicableCoupons } from "../queries/use-applicable-coupons";
import { toast } from "react-toastify";
import useSetting from "@/modules/store-settings/queries/use-settings";
import CouponCard from "./coupon-card";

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
      <Card shadow="sm" p="md" withBorder mt="md">
        <Skeleton height={20} width={150} mb="sm" />
        <Stack gap="sm">
          <Skeleton height={80} radius="md" />
          <Skeleton height={80} radius="md" />
        </Stack>
      </Card>
    );
  }

  // Show error state
  if (error) {
    return (
      <Card shadow="sm" p="md" withBorder mt="md">
        <Alert color="red" title="Unable to load coupons">
          Something went wrong while loading available coupons. Please try again
          later.
        </Alert>
      </Card>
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

  // Count coupons by type for stats
  const freeShippingCoupons = coupons.filter((c) => c.freeShipping).length;
  const percentageCoupons = coupons.filter(
    (c) => c.type === "PERCENTAGE",
  ).length;
  const fixedCoupons = coupons.filter((c) => c.type === "FIXED").length;

  return (
    <Card shadow="sm" p="md" withBorder mt="md">
      <Group justify="space-between" mb="sm">
        <Group gap="xs">
          <FaTag size={18} color="var(--mantine-color-blue-6)" />
          <Text fw={600}>Available Coupons</Text>
          <Tooltip
            label={`${freeShippingCoupons} with free shipping, ${percentageCoupons} percentage discounts, ${fixedCoupons} fixed amount`}
          >
            <ActionIcon size="sm" variant="subtle" color="gray">
              <FaInfoCircle size={14} />
            </ActionIcon>
          </Tooltip>
        </Group>
        <Badge variant="light" size="sm">
          {coupons.length} {coupons.length === 1 ? "Coupon" : "Coupons"}
        </Badge>
      </Group>

      <Stack gap="sm">
        {coupons.slice(0, 3).map((coupon) => (
          <CouponCard
            key={coupon.id}
            coupon={coupon}
            onCopy={copyToClipboard}
          />
        ))}

        {coupons.length > 3 && (
          <Text size="sm" c="dimmed" ta="center" mt="xs">
            And {coupons.length - 3} more coupon
            {coupons.length - 3 > 1 ? "s" : ""} available
          </Text>
        )}
      </Stack>
    </Card>
  );
}

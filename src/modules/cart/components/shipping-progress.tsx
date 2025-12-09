import { Box, Text, Group } from "@mantine/core";
import { FC } from "react";
import ProgressBar from "./progress-bar";
import { formatCurrency } from "../../../lib/utils/format-currency";
import { TbTruckDelivery } from "react-icons/tb";
import { CartProgressShippingData } from "../types/progress";

interface ShippingProgressProps {
  shippingProgress: CartProgressShippingData;
}

const ShippingProgress: FC<ShippingProgressProps> = ({ shippingProgress }) => {
  const { threshold, amountAway, percentage, isFree } = shippingProgress;

  return (
    <Box className="bg-blue-50 p-4 rounded-lg mb-4">
      <Group align="center" gap={8} mb={3}>
        <TbTruckDelivery size={20} color="#3B82F6" />
        <Text size="lg" fw={600} c="blue.9">
          Free Shipping
        </Text>
        {isFree && (
          <Text size="sm" c="green.6" fw={500}>
            ✓ Unlocked
          </Text>
        )}
      </Group>

      {!isFree ? (
        <>
          <ProgressBar
            value={percentage}
            label={`Add ${formatCurrency(amountAway)} more for free shipping`}
            color="blue"
            size="lg"
          />
          <Text size="sm" mt={2} c="blue.7">
            You&apos;re {formatCurrency(amountAway)} away from free shipping!
          </Text>
        </>
      ) : (
        <Box className="bg-green-100 p-3 rounded-md">
          <Text size="sm" c="green.7">
            Congratulations! You&apos;ve unlocked free shipping on this order.
          </Text>
        </Box>
      )}
    </Box>
  );
};

export default ShippingProgress;

import { Box } from "@mantine/core";
import { FC } from "react";
import { useCart } from "../providers/CartProvider";
import GiftProgressBar from "./gift-progress-bar";
import ShippingProgress from "./shipping-progress";

const CartProgressBars: FC = () => {
  const { cart, progress } = useCart();

  // Only show progress bars if cart has items
  if (!cart?.subtotal || cart?.subtotal <= 0) {
    return null;
  }

  return (
    <Box>
      {/* Gift Progress Bar - Animated component */}
      <GiftProgressBar />

      {/* Shipping Progress - Uncomment if needed */}
      {/*{progress?.shippingProgress && (
        <ShippingProgress shippingProgress={progress.shippingProgress} />
      )}*/}
    </Box>
  );
};

export default CartProgressBars;

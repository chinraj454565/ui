import { Box } from "@mantine/core";
import { FC } from "react";
import { useCart } from "../providers/CartProvider";
import GiftProgress from "./gift-progress";
import ShippingProgress from "./shipping-progress";

const CartProgressBars: FC = () => {
  const { cart, progress } = useCart();

  console.log(progress);

  // Only show progress bars if cart has items and progress data is available
  if (!cart?.subtotal || cart?.subtotal <= 0 || !progress) {
    return null;
  }

  return (
    <Box>
      {/* Gift Progress - Only show if there are gift tiers configured */}
      {progress.giftProgress && progress.giftProgress?.allTiers?.length > 0 && (
        <GiftProgress
          giftProgress={progress.giftProgress}
          cartSubtotal={cart.subtotal}
        />
      )}

      {/* Shipping Progress - Always show */}
      {/*{progress.shippingProgress && (
        <ShippingProgress shippingProgress={progress.shippingProgress} />
      )}*/}
    </Box>
  );
};

export default CartProgressBars;

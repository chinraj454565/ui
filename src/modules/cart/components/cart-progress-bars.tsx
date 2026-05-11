import { Box } from "@mantine/core";
import { FC } from "react";
import { useCart } from "../providers/CartProvider";
import GiftProgressBar from "./gift-progress-bar";

const CartProgressBars: FC = () => {
  const { cart } = useCart();

  if (!cart?.cartTotals?.subtotal || cart.cartTotals.subtotal <= 0) {
    return null;
  }

  return (
    <Box>
      <GiftProgressBar />
    </Box>
  );
};

export default CartProgressBars;

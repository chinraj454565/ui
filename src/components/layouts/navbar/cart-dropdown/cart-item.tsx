import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { formatMoney } from "@/modules/cart/utils/money";
import { ICartLine } from "@/modules/types/cart";
import { Anchor, Menu } from "@mantine/core";
import type { FC } from "react";

interface CartItemProps {
  line: ICartLine;
}

const CartItem: FC<CartItemProps> = ({ line }) => {
  const { removeCartItem } = useCartManager();

  return (
    <Menu.Item className="group">
      <div className="flex w-full grid-cols-1 p-1">
        <div className="pr-4 flex-1">
          <div className="flex gap-1">
            <div className="md:w-[50px] w-[50px] h-[50px] md:h-[50px] bg-gray-100 rounded-lg" />
            <div className="flex flex-col justify-between flex-1">
              <div>
                <strong className="text-xs leading-tight">
                  Variant {line.variantId.slice(0, 6)}…
                </strong>

                <div className="flex">
                  {line.quantity > 1 && (
                    <p className="text-[10px]">&nbsp;(x {line.quantity})</p>
                  )}
                </div>

                {line.type === "GIFT" && (
                  <p className="text-[10px] text-green-700">Free Gift</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="min-w-[100px] justify-self-end flex justify-center items-end flex-col">
          <p>{formatMoney(line.unitPrice)}</p>
          {line.type !== "GIFT" && (
            <Anchor
              size="xs"
              className="invisible group-hover:visible"
              onClick={() => removeCartItem(line.id)}
            >
              Remove
            </Anchor>
          )}
        </div>
      </div>
    </Menu.Item>
  );
};

export default CartItem;

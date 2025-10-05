import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { Anchor, Indicator, Menu, UnstyledButton } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FC } from "react";
import CartLists from "./cart-lists";
import { icons } from "@iconify-json/solar";
import Icon from "@/components/icons/icon";
import { SolarBagBold } from "@/components/icons/solar/bag-bold";
import { SolarBagBroken } from "@/components/icons/solar/bag-broken";

interface CartDropdownProps {}

const CartDropdown: FC<CartDropdownProps> = ({}) => {
  const { cart } = useCartManager();
  const [hovered, setHovered] = useState(false);
  const pathname = usePathname();

  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Menu
      trigger={!isMobile ? "hover" : "click"}
      disabled={pathname === "/cart"}
      transitionProps={{ transition: "fade-up", duration: 300 }}
    >
      <Menu.Target>
        <UnstyledButton
          component={Link}
          href="/cart"
          className="py-3 pb-3 md:py-4 "
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <Indicator
            label={cart?.totalItems || 0}
            classNames={{
              indicator: "w-3 h-3 md:w-5 md:h-5 text-[11px] md:text-xs",
            }}
          >
            {hovered || pathname === "/cart" ? (
              <SolarBagBold className="w-6 h-6" />
            ) : (
              <SolarBagBroken className="w-6 h-6" />
            )}
          </Indicator>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown w={350}>
        <div className="flex justify-between border-b items-center px-4 py-2">
          <p className="text-sm font-bold">Recently Added</p>
          <Anchor component={Link} href="/cart" className="text-xs">
            View all
          </Anchor>
        </div>
        <CartLists />
      </Menu.Dropdown>
    </Menu>
  );
};

export default CartDropdown;

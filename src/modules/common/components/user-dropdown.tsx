import { SolarUserLinear } from "@/components/icons/solar/user-linear";
import { useSignOut } from "@/modules/auth/mutations/use-sign-out";
import { useAuthModalStore } from "@/modules/auth/store";
import { ICustomerWithReward } from "@/modules/types/customer";
import { Menu } from "@mantine/core";
import type { FC } from "react";
import { useState } from "react";
import Link from "next/link";

interface UserDropdownProps {
  customer?: ICustomerWithReward;
}

const UserDropdown: FC<UserDropdownProps> = ({ customer }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const signOutMutation = useSignOut();
  const { setIsModalOpened, setCurrentView } = useAuthModalStore();

  const handleOpenAuthModal = (view: Parameters<typeof setCurrentView>[0]) => {
    setShowOverlay(true);
    setTimeout(() => setIsTransitioning(true), 10);

    setTimeout(() => {
      setCurrentView(view);
      setIsModalOpened(true);
      setShowOverlay(false);
      setIsTransitioning(false);
    }, 900);
  };

  const handleSignOut = () => {
    setShowOverlay(true);
    setTimeout(() => setIsTransitioning(true), 10);

    setTimeout(() => {
      signOutMutation.mutate();
      setShowOverlay(false);
      setIsTransitioning(false);
    }, 900);
  };

  return (
    <Menu
      trigger="hover"
      transitionProps={{ transition: "fade-up", duration: 300 }}
    >
      <Menu.Target>
        {customer ? (
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm cursor-pointer">
            {customer?.firstName
              ? `${customer?.firstName?.[0]}${customer?.lastName?.[0]}`.toUpperCase()
              : "G"}
          </div>
        ) : (
          <button className="px-2 py-5" aria-label="Open user menu">
            <SolarUserLinear className="w-6 h-6" />
          </button>
        )}
      </Menu.Target>

      <Menu.Dropdown w={220}>
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
            {customer?.firstName
              ? `${customer?.firstName?.[0]}${customer?.lastName?.[0]}`.toUpperCase()
              : "G"}
          </div>
          <span className="text-sm font-semibold">
            Hi, {customer?.firstName || "Guest"}
          </span>
        </div>

        <Menu.Item
          component={Link}
          href={customer ? "/account/info" : "#"}
          onClick={
            !customer ? () => handleOpenAuthModal("sign-in-email") : undefined
          }
        >
          Account Details
        </Menu.Item>

        <Menu.Item
          component={Link}
          href={customer ? "/account/orders" : "#"}
          onClick={
            !customer ? () => handleOpenAuthModal("sign-in-email") : undefined
          }
        >
          Order History
        </Menu.Item>

        <Menu.Item
          component={Link}
          href={customer ? "/account/rewards" : "/rewards"}
        >
          Rewards
        </Menu.Item>

        <Menu.Item
          component={Link}
          href={customer ? "/wish-list" : "#"}
          onClick={
            !customer ? () => handleOpenAuthModal("sign-in-email") : undefined
          }
        >
          Wishlist
        </Menu.Item>

        {/* <Menu.Item component={Link} href='/'>
          Locate a store
        </Menu.Item> */}

        <Menu.Item component="a" href="/#footer">
          Contact us
        </Menu.Item>

        <Menu.Divider />

        {customer && (
          <Menu.Item
            color="red"
            onClick={handleSignOut}
            disabled={signOutMutation.isPending}
          >
            Logout
          </Menu.Item>
        )}
      </Menu.Dropdown>
    </Menu>
  );
};

export default UserDropdown;

"use client";
import { cn } from "@/libs/cn";
import { useSignOut } from "@/modules/auth/mutations/use-sign-out";
import { Box } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";
import { FaSignOutAlt } from "react-icons/fa";

interface AccountMenuProps {}

const menuItems = [
  { href: "/account/info", label: "Account Details", icon: "/svg/menu1.svg" },
  { href: "/account/addresses", label: "Addresses", icon: "/svg/menu2.svg" },
  {
    href: "/account/orders?tab=orders",
    label: "Order History",
    icon: "/svg/menu3.svg",
  },
  { href: "/account/rewards", label: "Rewards", icon: "/svg/menu4.svg" },
  { href: "/account/affiliates", label: "Affiliates", icon: "/svg/menu4.svg" },
  { href: "/wish-list", label: "Wishlist", icon: "/svg/menu5.svg" },
  // {
  //   href: "/ai-skin-analysis",
  //   label: "AI Skin Analysis",
  //   icon: "/svg/menu6.svg",
  // },
  // {
  //   href: "/account/skin-analysis",
  //   label: "Skin Analysis",
  //   icon: "/svg/menu6.svg",
  // },
];

interface CustomIconProps {
  src: string;
  alt: string;
  isActive?: boolean;
  className?: string;
}

const CustomIcon: FC<CustomIconProps> = ({ src, alt, isActive, className }) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={20}
      height={20}
      className={cn(
        "transition-opacity",
        isActive ? "filter-primary" : "",
        className
      )}
    />
  );
};
const AccountMenu: FC<AccountMenuProps> = () => {
  const pathname = usePathname();
  const signOutMutation = useSignOut();

  return (
    <aside className="flex mt-6 md:mt-0 flex-col gap-1">
      {menuItems.map(({ href, label, icon }, index: number) => {
        const isActive = pathname === href.split("?")[0];

        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
              isActive
                ? "bg-[#F6E4E8] text-primary"
                : "text-gray-700  text-primary"
            )}
          >
            <CustomIcon
              src={icon}
              alt={label}
              isActive={isActive}
              className={cn((index === 5 || index === 6) && "opacity-50")}
            />

            {label}
          </Link>
        );
      })}

      <button
        onClick={() => signOutMutation.mutate()}
        className="flex md:hidden items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-[#F6E4E8]"
      >
        <FaSignOutAlt className="w-5 h-5 text-primary" />
        Sign Out
      </button>
    </aside>
  );
};

export default AccountMenu;

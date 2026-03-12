// import { SolarUserLinear } from "@/components/icons/solar/user-linear";
// import { useSignOut } from "@/modules/auth/mutations/use-sign-out";
// import { useAuthModalStore } from "@/modules/auth/store";
// import { ICustomerWithReward } from "@/modules/types/customer";
// import { Menu } from "@mantine/core";
// import type { FC } from "react";
// import { useState } from "react";
// import Link from "next/link";

// interface UserDropdownProps {
//   customer?: ICustomerWithReward;
// }

// const UserDropdown: FC<UserDropdownProps> = ({ customer }) => {
//   const [isTransitioning, setIsTransitioning] = useState(false);
//   const [showOverlay, setShowOverlay] = useState(false);

//   const signOutMutation = useSignOut();
//   const { setIsModalOpened, setCurrentView } = useAuthModalStore();

//   const handleOpenAuthModal = (view: Parameters<typeof setCurrentView>[0]) => {
//     setShowOverlay(true);
//     setTimeout(() => setIsTransitioning(true), 10);

//     setTimeout(() => {
//       setCurrentView(view);
//       setIsModalOpened(true);
//       setShowOverlay(false);
//       setIsTransitioning(false);
//     }, 300);
//   };

//   const handleSignOut = () => {
//     setShowOverlay(true);
//     setTimeout(() => setIsTransitioning(true), 10);

//     setTimeout(() => {
//       signOutMutation.mutate();
//       setShowOverlay(false);
//       setIsTransitioning(false);
//     }, 300);
//   };

//   return (
//     <Menu
//       trigger="hover"
//       transitionProps={{ transition: "fade-up", duration: 300 }}
//     >
//       <Menu.Target>
//         {customer ? (
//           <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm cursor-pointer">
//             {customer?.firstName
//               ? `${customer?.firstName?.[0]}${customer?.lastName?.[0]}`.toUpperCase()
//               : "G"}
//           </div>
//         ) : (
//           <button className="px-2 py-5" aria-label="Open user menu">
//             <SolarUserLinear className="w-6 h-6" />
//           </button>
//         )}
//       </Menu.Target>

//       <Menu.Dropdown w={220}>
//         <div className="flex items-center gap-3 px-3 py-2">
//           <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
//             {customer?.firstName
//               ? `${customer?.firstName?.[0]}${customer?.lastName?.[0]}`.toUpperCase()
//               : "G"}
//           </div>
//           <span className="text-sm font-semibold">
//             Hi, {customer?.firstName || "Guest"}
//           </span>
//         </div>

//         <Menu.Item
//           component={Link}
//           href={customer ? "/account/info" : "#"}
//           onClick={
//             !customer ? () => handleOpenAuthModal("sign-in-email") : undefined
//           }
//         >
//           Account Details
//         </Menu.Item>

//         <Menu.Item
//           component={Link}
//           href={customer ? "/account/orders" : "#"}
//           onClick={
//             !customer ? () => handleOpenAuthModal("sign-in-email") : undefined
//           }
//         >
//           Order History
//         </Menu.Item>

//         <Menu.Item
//           component={Link}
//           href={customer ? "/account/rewards" : "/rewards"}
//         >
//           Rewards
//         </Menu.Item>

//         <Menu.Item
//           component={Link}
//           href={customer ? "/wish-list" : "#"}
//           onClick={
//             !customer ? () => handleOpenAuthModal("sign-in-email") : undefined
//           }
//         >
//           Wishlist
//         </Menu.Item>

//         {/* <Menu.Item component={Link} href='/'>
//           Locate a store
//         </Menu.Item> */}

//         <Menu.Item component="a" href="/#footer">
//           Contact us
//         </Menu.Item>

//         <Menu.Divider />

//         {customer && (
//           <Menu.Item
//             color="red"
//             onClick={handleSignOut}
//             disabled={signOutMutation.isPending}
//           >
//             Logout
//           </Menu.Item>
//         )}
//       </Menu.Dropdown>
//     </Menu>
//   );
// };

// export default UserDropdown;



"use client";

import { SolarUserLinear } from "@/components/icons/solar/user-linear";
import { useSignOut } from "@/modules/auth/mutations/use-sign-out";
import { useAuthModalStore } from "@/modules/auth/store";
import { ICustomer, ICustomerWithReward } from "@/modules/types/customer"; // Import base ICustomer
import { Menu } from "@mantine/core";
import Link from "next/link";
import { FC } from "react";
import { 
  LuBox, 
  LuHeart, 
  LuUserCog, 
  LuGift, 
  LuPhone, 
  LuLogOut 
} from "react-icons/lu";

interface UserDropdownProps {
  // Relaxed type to accept standard customer object from Navbar
  customer?: ICustomer;
}

const UserDropdown: FC<UserDropdownProps> = ({ customer }) => {
  const currentDay = new Date().toLocaleDateString("en-US", { weekday: "long" });
  
  const signOutMutation = useSignOut();
  const { setIsModalOpened, setCurrentView } = useAuthModalStore();

  const handleOpenAuthModal = (view: Parameters<typeof setCurrentView>[0]) => {
    setCurrentView(view);
    setIsModalOpened(true);
  };

  // Safely access points by treating customer as WithReward potentially, defaulting to 0
  const points = (customer as ICustomerWithReward)?.loyaltyPoints || 0;

  return (
    <Menu
      trigger="hover"
      openDelay={50}
      closeDelay={200}
      position="bottom-end"
      offset={12}
      withArrow
      shadow="md"
      transitionProps={{ transition: "pop-top-right", duration: 200 }}
    >
      <Menu.Target>
        <button className="flex items-center gap-2 text-left focus:outline-none hover:opacity-80 transition-opacity">
          {customer ? (
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              {customer?.firstName
                ? `${customer?.firstName?.[0]}${customer?.lastName?.[0]}`.toUpperCase()
                : "G"}
            </div>
          ) : (
            <div className="p-1">
               <SolarUserLinear className="w-7 h-7 text-gray-700" />
            </div>
          )}
          
          <div className="flex flex-col leading-tight">
             <span className="text-xs font-bold text-gray-900">
               {customer ? `Hi, ${customer.firstName}` : "Sign In"}
             </span>
             <span className="text-[10px] text-gray-500 font-medium">
               {customer ? `Points ${points}` : "for FREE Shipping 🚚"}
             </span>
          </div>
        </button>
      </Menu.Target>

      <Menu.Dropdown className="p-0 border border-gray-100 shadow-xl rounded-xl w-[300px] overflow-hidden">
        
        {/* HEADER: GUEST */}
        {!customer && (
          <div className="p-5 border-b bg-white">
            <div className="flex items-center gap-3 mb-2">
               <div className="p-1.5 rounded-full bg-gray-100">
                 <SolarUserLinear className="w-6 h-6 text-black" />
               </div>
               <h3 className="font-bold text-base text-gray-900">
                 Happy {currentDay}, Beautiful
               </h3>
            </div>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed pl-1">
              Sign in for FREE standard shipping on all orders.
            </p>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleOpenAuthModal("sign-in-email")}
                className="flex-1 bg-[#962E3C] hover:bg-[#962E3C] text-white font-bold py-2 rounded-full text-sm transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => handleOpenAuthModal("sign-up-email")}
                className="flex-1 bg-white border border-[#962E3C] text-[#962E3C] hover:bg-green-50 font-bold py-2 rounded-full text-sm transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}

        {/* HEADER: LOGGED IN USER */}
        {customer && (
           <div className="p-4 border-b bg-gray-50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                {customer?.firstName?.[0]}
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-gray-900 truncate">{customer.firstName} {customer.lastName}</p>
                <p className="text-xs text-gray-500 truncate">{customer.email}</p>
              </div>
           </div>
        )}

        {/* MENU LIST */}
        <div className="py-2">
          
          <Menu.Item
            component={Link}
            href={customer ? "/account/orders" : "#"}
            onClick={!customer ? () => handleOpenAuthModal("sign-in-email") : undefined}
            className="hover:bg-gray-50 px-4 py-3"
          >
            <div className="flex items-start gap-3">
              <LuBox className="w-5 h-5 mt-0.5 text-gray-700" />
              <div>
                <p className="text-sm font-bold text-gray-900 leading-none mb-1">Orders</p>
                <p className="text-[11px] text-gray-500 leading-tight">View and track your orders</p>
              </div>
            </div>
          </Menu.Item>

          <Menu.Item
            component={Link}
            href={customer ? "/wish-list" : "#"}
            onClick={!customer ? () => handleOpenAuthModal("sign-in-email") : undefined}
            className="hover:bg-gray-50 px-4 py-3"
          >
            <div className="flex items-start gap-3">
              <LuHeart className="w-5 h-5 mt-0.5 text-gray-700" />
              <div>
                <p className="text-sm font-bold text-gray-900 leading-none mb-1">Loves</p>
                <p className="text-[11px] text-gray-500 leading-tight">View saved products</p>
              </div>
            </div>
          </Menu.Item>

          <Menu.Item
            component={Link}
            href={customer ? "/account/info" : "#"}
            onClick={!customer ? () => handleOpenAuthModal("sign-in-email") : undefined}
            className="hover:bg-gray-50 px-4 py-3"
          >
            <div className="flex items-start gap-3">
              <LuUserCog className="w-5 h-5 mt-0.5 text-gray-700" />
              <div>
                <p className="text-sm font-bold text-gray-900 leading-none mb-1">Account Settings</p>
                <p className="text-[11px] text-gray-500 leading-tight">Manage your account settings</p>
              </div>
            </div>
          </Menu.Item>

          <div className="h-px bg-gray-100 my-1 mx-4" />

          <Menu.Item
            component={Link}
            href={customer ? "/account/rewards" : "/rewards"}
            className="hover:bg-gray-50 px-4 py-2"
          >
             <div className="flex items-center gap-3">
               <LuGift className="w-5 h-5 text-gray-700" />
               <span className="text-sm font-medium text-gray-700">Rewards</span>
             </div>
          </Menu.Item>

          <Menu.Item
            component="a" 
            href="/#footer"
            className="hover:bg-gray-50 px-4 py-2"
          >
            <div className="flex items-center gap-3">
               <LuPhone className="w-5 h-5 text-gray-700" />
               <span className="text-sm font-medium text-gray-700">Contact us</span>
             </div>
          </Menu.Item>

          {customer && (
            <>
              <Menu.Divider />
              <Menu.Item
                color="red"
                onClick={() => signOutMutation.mutate()}
                disabled={signOutMutation.isPending}
                className="px-4 py-2"
              >
                <div className="flex items-center gap-3">
                  <LuLogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </div>
              </Menu.Item>
            </>
          )}
        </div>
      </Menu.Dropdown>
    </Menu>
  );
};

export default UserDropdown;
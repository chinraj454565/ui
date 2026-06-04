// "use client";

// import SignedIn from "@/modules/auth/components/signed-in";
// import SignedOut from "@/modules/auth/components/signed-out";
// import { useAuthModalStore } from "@/modules/auth/store";
// import UserDropdown from "@/modules/common/components/user-dropdown";
// import { Button, Skeleton } from "@mantine/core";
// import { usePathname, useRouter } from "next/navigation";
// import { useDebouncedValue } from "@mantine/hooks";
// import { useQueryState } from "nuqs";
// import { FC, useEffect, useState } from "react";
// import { LuSearch } from "react-icons/lu";
// import CartDropdown from "./cart-dropdown/cart-dropdown";
// import { useStoreSetting } from "@/providers/store-setting-provider";
// import OImage from "@/modules/common/components/o-image";
// import Link from "next/link";
// import MobileNavbar from "./mobile-navbar";

// const Navbar: FC = () => {
//   const pathname = usePathname();
//   const router = useRouter();
//   const { setCurrentView } = useAuthModalStore();
//   const [search, setSearch] = useQueryState("q", {
//     clearOnDefault: true,
//     defaultValue: "",
//   });
//   const [inputValue, setInputValue] = useState(search || "");
//   const [debouncedValue] = useDebouncedValue(inputValue, 400);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const { title, logo } = useStoreSetting();

//   useEffect(() => {
//     setSearch(debouncedValue);
//   }, [debouncedValue, setSearch]);

//   return (
//     <>
//       <header className="bg-white sticky top-0 z-[99] ">
//         <div className="container py-2 flex items-center justify-between gap-4 flex-wrap border-b-0 md:border-b-2">
//           <div className="flex items-center gap-3 flex-shrink-0">
//             <button
//               className="md:hidden"
//               onClick={() => setSidebarOpen(true)}
//               aria-label="Open menu"
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             </button>

//             <Link href="/" className="block">
//               <OImage
//                 src={logo || "/logo.png"}
//                 alt={title}
//                 className="max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]"
//                 width={200}
//                 height={100}
//               />
//             </Link>
//           </div>

//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               router.push(`/search?q=${inputValue || ""}`);
//             }}
//             className="flex-1 bg-[#f4f4f4] h-10 px-3 rounded-md  items-center max-w-full hidden md:flex"
//           >
//             <button type="submit" aria-label="Search">
//               <LuSearch className="w-5 h-5 text-[#AEABAE]" />
//             </button>
//             <input
//               type="search"
//               name="q"
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               placeholder="Search for skin products"
//               className="outline-none flex-1 w-full p-2 text-sm border-none bg-transparent"
//             />
//           </form>

//           <div className="flex items-center gap-4">
//             <Link
//               target="_blank"
//               href="https://track.beautybarn.in"
//               className="hidden md:inline text-sm"
//             >
//               Track order
//             </Link>

//             <CartDropdown />

//             <SignedOut>
//               <UserDropdown />
//             </SignedOut>
//             <SignedIn loader={<Skeleton height={24} width={24} radius="xl" />}>
//               {({ customer }) => <UserDropdown customer={customer} />}
//             </SignedIn>
//           </div>
//         </div>
//         <div className="px-3  ">
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               router.push(`/search?q=${inputValue || ""}`);
//             }}
//             className="flex-1 bg-[#f4f4f4] h-10 px-3 rounded-md  items-center max-w-full md:hidden flex"
//           >
//             <button type="submit" aria-label="Search">
//               <LuSearch className="w-5 h-5 text-[#AEABAE]" />
//             </button>
//             <input
//               type="search"
//               name="q"
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               placeholder="Search for skin products"
//               className="outline-none flex-1 w-full p-2 text-sm border-none bg-transparent"
//             />
//           </form>
//         </div>
//       </header>

//       <MobileNavbar
//         isOpen={sidebarOpen}
//         onClose={() => setSidebarOpen(false)}
//       />
//     </>
//   );
// };

// export default Navbar;

// "use client"
// import SignedIn from "@/modules/auth/components/signed-in"
// import SignedOut from "@/modules/auth/components/signed-out"
// import { useAuthModalStore } from "@/modules/auth/store"
// import UserDropdown from "@/modules/common/components/user-dropdown"
// import { Button } from "@mantine/core"
// import Link from "next/link"
// import { usePathname, useRouter } from "next/navigation"

// import { useDebouncedValue } from "@mantine/hooks"
// import { useQueryState } from "nuqs"
// import { FC, useEffect, useState } from "react"
// import { LuSearch } from "react-icons/lu"
// import CartDropdown from "./cart-dropdown/cart-dropdown"
// import WishlistDropdown from "./wishlist-dropdown/wishlist-dropdown"
// import { useStoreSetting } from "@/providers/store-setting-provider"
// import OImage from "@/modules/common/components/o-image"
// import MobileNavbar from "./mobile-navbar"

// interface NavbarProps {}

// const Navbar: FC<NavbarProps> = () => {
//   const pathname = usePathname()
//   const [search, setSearch] = useQueryState("q", {
//     clearOnDefault: true,
//     defaultValue: "",
//   })
//   const [inputValue, setInputValue] = useState(search || "")
//   const [debouncedValue] = useDebouncedValue(inputValue, 400)
//   const { setCurrentView } = useAuthModalStore()
//   const router = useRouter()

//   const { title, logo } = useStoreSetting()

//   useEffect(() => {
//     setSearch(debouncedValue)
//   }, [debouncedValue, setSearch])

//   const isHome = pathname === "/" || pathname === ""
// const [sidebarOpen, setSidebarOpen] = useState(false)

//   return (
//     <>
//       {/* TOP NAV */}
//       <header className="bg-white shadow-card sticky top-0 z-[99]">
//         <div className="container flex items-center gap-2 py-2 sm:gap-5">
//            <button
//     className="md:hidden mr-1"
//     onClick={() => setSidebarOpen(true)}
//     aria-label="Open menu"
//   >
//     <svg
//       className="w-6 h-6"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.5"
//       viewBox="0 0 24 24"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M4 6h16M4 12h16M4 18h16"
//       />
//     </svg>
//   </button>
//           {/* LOGO */}
//           <Link
//             href="/"
//             className="text-base sm:text-lg md:text-2xl tracking-[5px] font-medium"
//           >
//             <OImage
//               src={logo || "/logo.png"}
//               alt={title}
//               className="max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]"
//               width={200}
//               height={100}
//             />
//           </Link>

//           {/* SEARCH BOX */}
//           <form
//             onSubmit={(e) => {
//               e.preventDefault()
//               router.push(`/search?q=${inputValue || ""}`)
//             }}
//             className="w-16 flex-1 items-center bg-[#f4f4f4] flex h-8 md:h-10 px-2 rounded-md"
//           >
//             <button type="submit">
//               <LuSearch className="w-4 h-4 text-[#AEABAE]" />
//             </button>

//             <input
//               type="search"
//               name="q"
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               placeholder="Search"
//               className="outline-none flex-1 w-full p-2 text-sm bg-transparent"
//             />
//           </form>

//           {/* RIGHT SECTION (DESKTOP) */}
//           <div className="items-center gap-6 hidden md:flex">

//             {/* USER SECTION - SIGNED OUT */}
//             <SignedOut>
//                  <UserDropdown />
//             </SignedOut>

//             {/* USER SECTION - SIGNED IN */}
//             <SignedIn>
//               {({ customer }) => (
//                 <UserDropdown customer={customer} />
//               )}
//             </SignedIn>

//             {/* WISHLIST */}
//             <WishlistDropdown />

//             {/* CART */}
//             <CartDropdown />
//           </div>
//         </div>
//       </header>

//       {/* MOBILE SIGN-IN BANNER - ONLY FOR HOMEPAGE */}
//       <SignedOut>
//         {isHome && (
//           <div className="border-y md:hidden">
//             <div className="container py-2 flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-bold">Sign in for FREE Shipping 🚚</p>
//                 <p className="text-xs">
//                   Don&apos;t have an account?{" "}
//                   <button
//                     onClick={() => setCurrentView("sign-up-email")}
//                     className="text-blue-600 underline"
//                   >
//                     Create an account
//                   </button>
//                 </p>
//               </div>

//               <div>
//                 <Button
//                   onClick={() => setCurrentView("sign-in-email")}
//                   size="xs"
//                   radius="xl"
//                   className="px-6 text-white"
//                 >
//                   Sign In
//                 </Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </SignedOut>
//       <MobileNavbar
//   isOpen={sidebarOpen}
//   onClose={() => setSidebarOpen(false)}
// />

//     </>
//   )
// }

// export default Navbar

// "use client"

// import SignedIn from "@/modules/auth/components/signed-in"
// import SignedOut from "@/modules/auth/components/signed-out"
// import UserDropdown from "@/modules/common/components/user-dropdown"
// import Link from "next/link"
// import { useRouter } from "next/navigation"
// import { useDebouncedValue } from "@mantine/hooks"
// import { useQueryState } from "nuqs"
// import { FC, useEffect, useState } from "react"
// import { LuSearch } from "react-icons/lu"
// import CartDropdown from "./cart-dropdown/cart-dropdown"
// import WishlistDropdown from "./wishlist-dropdown/wishlist-dropdown"
// import { useStoreSetting } from "@/providers/store-setting-provider"
// import OImage from "@/modules/common/components/o-image"
// import MobileNavbar from "./mobile-navbar"

// interface NavbarProps {}

// const Navbar: FC<NavbarProps> = () => {
//   const router = useRouter()
//   const { title, logo } = useStoreSetting()

//   const [search, setSearch] = useQueryState("q", {
//     clearOnDefault: true,
//     defaultValue: "",
//   })

//   const [inputValue, setInputValue] = useState(search || "")
//   const [debouncedValue] = useDebouncedValue(inputValue, 400)
//   const [sidebarOpen, setSidebarOpen] = useState(false)

//   useEffect(() => {
//     setSearch(debouncedValue)
//   }, [debouncedValue, setSearch])

//   return (
//     <>
//       {/* HEADER */}
//   <header className="bg-white shadow-card sticky top-0 z-[99]">
//   <div className="container py-2">

//     {/* TOP ROW */}
//     <div className="flex items-center gap-3 lg:gap-4">

//       {/* LEFT : MENU + LOGO */}
//       <div className="flex items-center gap-2 shrink-0">
//         <button
//           className="md:hidden"
//           onClick={() => setSidebarOpen(true)}
//           aria-label="Open menu"
//         >
//           <svg
//             className="w-6 h-6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//             viewBox="0 0 24 24"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
//           </svg>
//         </button>

//         <Link href="/">
//           <OImage
//             src={logo || "/logo.png"}
//             alt={title}
//             className="max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]"
//             width={200}
//             height={100}
//           />
//         </Link>
//       </div>

//       {/* DESKTOP SEARCH — FILLS BETWEEN */}
//     <div className="hidden md:flex flex-1">
//   <form
//     onSubmit={(e) => {
//       e.preventDefault()
//       router.push(`/search?q=${inputValue || ""}`)
//     }}
//     className="flex w-full items-center bg-[#f4f4f4] h-10 px-4 rounded-md"
//   >
//     <LuSearch className="w-5 h-5 text-[#AEABAE]" />

//     <input
//       type="search"
//       name="q"
//       value={inputValue}
//       onChange={(e) => setInputValue(e.target.value)}
//       placeholder="Search for skin products"
//       className="outline-none flex-1 w-full p-2 text-sm bg-transparent"
//     />
//   </form>
// </div>

//       {/* RIGHT ICONS */}
//       <div className="flex items-center gap-4 shrink-0 ml-auto">
//         <SignedOut>
//           <UserDropdown />
//         </SignedOut>

//         <SignedIn>
//           {({ customer }) => <UserDropdown customer={customer} />}
//         </SignedIn>

//         <WishlistDropdown />
//         <CartDropdown />
//       </div>

//     </div>

//     {/* MOBILE SEARCH */}
//     <form
//       onSubmit={(e) => {
//         e.preventDefault()
//         router.push(`/search?q=${inputValue || ""}`)
//       }}
//       className="md:hidden mt-2 flex items-center bg-[#f4f4f4] h-9 px-3 rounded-md w-full"
//     >
//       <LuSearch className="w-4 h-4 text-[#AEABAE]" />

//       <input
//         type="search"
//         name="q"
//         value={inputValue}
//         onChange={(e) => setInputValue(e.target.value)}
//         placeholder="Search"
//         className="outline-none flex-1 w-full p-2 text-sm bg-transparent"
//       />
//     </form>

//   </div>
// </header>

//       {/* MOBILE SIDEBAR */}
//       <MobileNavbar
//         isOpen={sidebarOpen}
//         onClose={() => setSidebarOpen(false)}
//       />
//     </>
//   )
// }

// export default Navbar

"use client";

import SignedIn from "@/modules/auth/components/signed-in";
import SignedOut from "@/modules/auth/components/signed-out";
import UserDropdown from "@/modules/common/components/user-dropdown";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDebouncedValue } from "@mantine/hooks";
import { useQueryState } from "nuqs";
import { FC, useEffect, useState } from "react";
import { LuSearch } from "react-icons/lu";
import CartDropdown from "./cart-dropdown/cart-dropdown";
import WishlistDropdown from "./wishlist-dropdown/wishlist-dropdown";
import { useStoreSetting } from "@/providers/store-setting-provider";
import OImage from "@/modules/common/components/o-image";
import MobileNavbar from "./mobile-navbar";

interface NavbarProps {}

const Navbar: FC<NavbarProps> = () => {
  const router = useRouter();
  const { title, logo } = useStoreSetting();

  const [search, setSearch] = useQueryState("q", {
    clearOnDefault: true,
    defaultValue: "",
  });

  const [inputValue, setInputValue] = useState(search || "");
  const [debouncedValue] = useDebouncedValue(inputValue, 400);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSearch(debouncedValue);
  }, [debouncedValue, setSearch]);

  return (
    <>
      {/* HEADER */}
      <header className="bg-white shadow-card sticky top-0 z-[99]">
        <div className="container py-2">
          {/* TOP ROW */}
          <div className="flex items-center gap-3 lg:gap-4">
            {/* LEFT: MENU + LOGO */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                className="md:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <Link href="/">
                <OImage
                  src={logo || "/logo.png"}
                  alt={title}
                  className="max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]"
                  width={200}
                  height={100}
                />
              </Link>
            </div>

            {/* DESKTOP SEARCH — fills between */}
            <div className="hidden md:flex flex-1">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  router.push(`/search?q=${inputValue || ""}`);
                }}
                className="flex w-full items-center bg-[#f4f4f4] h-10 px-4 rounded-md"
              >
                <LuSearch className="w-5 h-5 text-[#AEABAE]" />
                <input
                  type="search"
                  name="q"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Search for skin products"
                  className="outline-none flex-1 w-full p-2 text-sm bg-transparent"
                />
              </form>
            </div>

            {/* RIGHT ICONS */}
            <div className="flex items-center gap-2 shrink-0 ml-auto">
              {/* User icon — always visible. Hide "Sign In / FREE Shipping" label on mobile */}
              <div className="[&_span]:hidden [&_p]:hidden [&_.user-label]:hidden md:[&_span]:inline md:[&_p]:inline md:[&_.user-label]:inline">
                <SignedOut>
                  <UserDropdown />
                </SignedOut>
                <SignedIn>
                  {({ customer }) => <UserDropdown customer={customer} />}
                </SignedIn>
              </div>

              {/* ❤️ Wishlist — visible on ALL screen sizes */}
              <WishlistDropdown />

              {/* Cart — always visible */}
              <CartDropdown />
            </div>
          </div>

          {/* MOBILE SEARCH */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/search?q=${inputValue || ""}`);
            }}
            className="md:hidden mt-2 flex items-center bg-[#f4f4f4] h-9 px-3 rounded-md w-full"
          >
            <LuSearch className="w-4 h-4 text-[#AEABAE]" />
            <input
              type="search"
              name="q"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search"
              className="outline-none flex-1 w-full p-2 text-sm bg-transparent"
            />
          </form>
        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      <MobileNavbar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </>
  );
};

export default Navbar;

// "use client";
// import { useSession } from "@/modules/auth/queries/use-session";
// import RewardPointsDisplay from "@/modules/common/components/reward-points-display";
// import { useSocket } from "@/modules/common/hooks/use-socket";
// import { useAverageRating } from "@/modules/product-review/queries/use-average-rating";
// import useSetting from "@/modules/store-settings/queries/use-settings";
// import { IProduct, IProductVariant } from "@/modules/types/product";
// import {
//   Badge,
//   Box,
//   Button,
//   Card,
//   Divider,
//   NativeSelect,
//   Rating,
//   Skeleton,
//   Text,
//   Tooltip,
// } from "@mantine/core";
// import { useEffect, useMemo, useState, type FC } from "react";
// import { BsCash } from "react-icons/bs";
// import { IoChevronDown, IoHeart } from "react-icons/io5";
// import { LiaHandHoldingHeartSolid } from "react-icons/lia";
// import { LuCheck, LuX } from "react-icons/lu";
// import { TfiSupport } from "react-icons/tfi";
// import { useCartManager } from "../../cart/queries/use-cart-manager";
// import { useOutOfStock } from "../lib/stock";
// import { useProduct } from "../provider/product-provider";
// import Amount from "./amount";
// import BuyNow from "./buy-now";
// import NotifyMeButton from "./NotifyMeButton";
// import ProductDetailWishlist from "./product-detail-wishlist";
// import { useStoreSetting } from "@/providers/store-setting-provider";
// import { useCart } from "@/modules/cart/providers/CartProvider";

// interface ProductDetailProps {}

// const ProductDetail: FC<ProductDetailProps> = () => {
//   const { product } = useProduct();
//   const { customer } = useSession();
//   const [quantity, setQuantity] = useState("1");
//   const { addItemToCart, cart } = useCart();

//   const { title } = useStoreSetting();

//   const [wishlistCount, setWishlistCount] = useState<number>(
//     product?._count?.lists || 0
//   );
//   const { data: showStockQuantityData, isLoading: isShowStockQuantityLoading } =
//     useSetting({
//       key: "show_stock_quantity",
//     });
//   const { averageRating: averageRatingData, isLoading } = useAverageRating(
//     product?.id as string
//   );
//   const { currentVariant, setCurrentVariant } = useProduct();
//   const [inventoryQuantity, setInventoryQuantity] = useState<number | null>(
//     currentVariant?.inventoryQuantity ?? null
//   );
//   const { emit, on, off, isConnected } = useSocket(
//     `${process.env.NEXT_PUBLIC_API_URL}/store/me/product-inventory`
//   );

//   useEffect(() => {
//     if (currentVariant) {
//       setInventoryQuantity(currentVariant.inventoryQuantity);
//     }
//   }, [currentVariant]);

//   const isItemMoreThan100InCart = useMemo(() => {
//     return (
//       (cart?.lineItems?.find((item) => item.variantId === currentVariant?.id)
//         ?.quantity ?? 0) >= 100
//     );
//   }, [cart, currentVariant]);

//   useEffect(() => {
//     if (!currentVariant || !isConnected) return;
//     emit("subscribe_to_inventory", currentVariant.id);
//     const handleInventoryUpdate = (data: {
//       variantId: string;
//       quantity: number;
//     }) => {
//       if (data.variantId === currentVariant.id) {
//         setInventoryQuantity(data.quantity);
//       }
//     };
//     on("inventory_update", handleInventoryUpdate);
//     return () => {
//       emit("unsubscribe_from_inventory", currentVariant.id);
//       off("inventory_update", handleInventoryUpdate);
//     };
//   }, [currentVariant?.id, isConnected, emit, on, off, currentVariant]);

//   const currentVariantInCart = cart?.lineItems?.find(
//     (item) => item.variantId === currentVariant?.id
//   );
//   // Use the utility hook to determine stock status
//   const isOutOfStock = useOutOfStock(currentVariant || undefined);

//   // Calculate maximum quantity available for purchase
//   const maxQuantity =
//     inventoryQuantity !== null
//       ? inventoryQuantity - (currentVariantInCart?.quantity || 0)
//       : 10;

//   // Debug logging
//   console.log("Debug quantity calculation:", {
//     inventoryQuantity,
//     currentVariantInCart: currentVariantInCart?.quantity,
//     maxQuantity,
//     currentVariant: currentVariant?.id,
//   });

//   // Generate quantity options based on available stock
//   const quantityOptions = Array.from(
//     { length: Math.min(Math.max(maxQuantity, 1), 10) },
//     (_, i) => i + 1
//   ).map((option) => ({
//     value: option.toString(),
//     label: option.toString(),
//   }));

//   console.log("Generated quantity options:", quantityOptions);

//   // Ensure quantity options always has at least one option for UI consistency
//   const safeQuantityOptions =
//     quantityOptions.length > 0 ? quantityOptions : [{ value: "1", label: "1" }];

//   useEffect(() => {
//     if (!currentVariant && product?.variants?.length) {
//       setCurrentVariant(product?.variants[0] as unknown as IProductVariant);
//     }
//   }, [currentVariant, product, setCurrentVariant]);

//   useEffect(() => {
//     const currentQuantity = parseInt(quantity);
//     if (maxQuantity < currentQuantity || currentQuantity <= 0) {
//       setQuantity(maxQuantity > 0 ? "1" : "0");
//     }
//   }, [maxQuantity, quantity]);

//   const handleAddToBasket = () => {
//     if (isOutOfStock || !product) return;
//     addItemToCart({
//       productId: product.id,
//       variantId: currentVariant?.id ?? "",
//       quantity: parseInt(quantity),
//       type: "PRODUCT",
//       product: product,
//     });
//   };

//   const InfoBox = ({
//     description,
//     icon,
//   }: {
//     description: string;
//     icon: React.ReactNode;
//   }) => (
//     <Card
//       shadow="sm"
//       padding="sm"
//       withBorder
//       style={{
//         flex: 1,
//         maxWidth: "300px",
//         display: "flex",
//         padding: "18px 7px",
//         alignItems: "center",
//         textAlign: "center",
//       }}
//     >
//       <div style={{ marginBottom: "12px", color: "#AE235B", fontSize: "22px" }}>
//         {icon}
//       </div>
//       <Text size="sm" c="dimmed">
//         {description}
//       </Text>
//     </Card>
//   );

//   const isInventoryLoading = !currentVariant || isShowStockQuantityLoading;
//   const isPriceLoading = !currentVariant;
//   const isReviewsLoading = isLoading || !product?.id;
//   const isLovesCountLoading = !product?._count;

//   return (
//     <div className="flex gap-2 px-3 flex-col h-full justify-between">
//       <div className="flex flex-col gap-2">
//         <div className="flex items-center gap-2 overflow-hidden">
//           {isPriceLoading ? (
//             <div className="flex items-center gap-2 w-full">
//               <Skeleton height={32} width="80%" />
//               <Skeleton height={24} width={50} radius="xl" />
//             </div>
//           ) : (
//             <>
//               <Tooltip label={product?.title} multiline withArrow>
//                 <h1 className="text-2xl font-bold max-w-[90%] line-clamp-3 cursor-help">
//                   {product?.title}
//                 </h1>
//               </Tooltip>
//               {currentVariant &&
//                 currentVariant.originalPrice &&
//                 currentVariant.currentPrice &&
//                 currentVariant.originalPrice > currentVariant.currentPrice && (
//                   <Badge
//                     color="red"
//                     variant="filled"
//                     classNames={{
//                       label: "overflow-visible text",
//                     }}
//                     className="uppercase"
//                   >
//                     Sale
//                   </Badge>
//                 )}
//             </>
//           )}
//         </div>
//         <div className="flex items-center gap-2">
//           {isReviewsLoading ? (
//             <div className="flex items-center gap-1 group">
//               <Skeleton height={20} width={100} />
//               <Skeleton height={16} width={40} />
//               <Skeleton height={16} width={80} />
//             </div>
//           ) : (
//             <div
//               className="flex items-center gap-1 group"
//               onClick={() => {
//                 const el = document.getElementById("related");
//                 el?.scrollIntoView({ behavior: "smooth" });
//               }}
//             >
//               <button>
//                 <Rating
//                   value={averageRatingData?.averageRating || 0}
//                   readOnly
//                   styles={{
//                     root: {},
//                     symbolBody: {
//                       cursor: "pointer",
//                       marginLeft: "5px 0 3px",
//                     },
//                   }}
//                 />
//               </button>
//               <span className="text-sm text-gray-500 cursor-pointer">
//                 {averageRatingData?.averageRating?.toFixed(1) || 0}/5.0
//               </span>
//               <button
//                 className="cursor-pointer"
//                 onClick={() => {
//                   const el = document.getElementById("related");
//                   el?.scrollIntoView({ behavior: "smooth" });
//                 }}
//               >
//                 <span className="text-sm text-gray-500 border-b-2 border-transparent group-hover:border-gray-400 transition">
//                   ({averageRatingData?.totalReviews || 0} ratings)
//                 </span>
//               </button>
//             </div>
//           )}
//           <Divider orientation="vertical" />
//           {isLovesCountLoading ? (
//             <div className="flex items-center">
//               <Skeleton height={16} width={16} radius="xl" className="mr-1" />
//               <Skeleton height={16} width={60} />
//             </div>
//           ) : (
//             <div className="flex items-center">
//               <IoHeart className="w-4 h-4 text-gray-600" />
//               <span className="ml-1 text-sm whitespace-nowrap text-gray-600">
//                 {Intl.NumberFormat("en-US", {
//                   notation: "compact",
//                 }).format(wishlistCount)}{" "}
//                 loves
//               </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <RewardPointsDisplay
//         amount={currentVariant?.currentPrice ?? 0}
//         className="text-sm"
//         labelText="Earn"
//         afterLabelText="Reward Points"
//         classNames={{
//           label: "text-gray-500",
//           amount: "font-bold text-gray-500",
//           afterLabel: "text-gray-500",
//         }}
//         checkMinCartTotal={false}
//       />
//       <div className="flex max-w-md flex-col gap-2">
//         {isPriceLoading ? (
//           <div className="flex flex-col gap-1">
//             <div className="flex gap-2 items-center">
//               <Skeleton height={32} width={100} />
//               <Skeleton height={20} width={80} />
//               <Skeleton height={20} width={60} />
//             </div>
//             <Skeleton height={16} width={150} />
//           </div>
//         ) : (
//           <Amount variant={currentVariant} />
//         )}
//       </div>
//       <Box
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           gap: "6px",
//           flexWrap: "wrap",
//           margin: "20px 0",
//           maxWidth: "100%",
//         }}
//       >
//         {isPriceLoading ? (
//           <>
//             <Skeleton height={80} width="30%" radius="sm" />
//             <Skeleton height={80} width="30%" radius="sm" />
//             <Skeleton height={80} width="30%" radius="sm" />
//           </>
//         ) : (
//           <>
//             <InfoBox
//               description={`Earn points with ${title} Rewards`}
//               icon={<BsCash />}
//             />
//             <InfoBox
//               description={`The ${title} Guarantee`}
//               icon={<LiaHandHoldingHeartSolid />}
//             />
//             <InfoBox
//               description="Bespoke Skincare Consultation"
//               icon={<TfiSupport />}
//             />
//           </>
//         )}
//       </Box>
//       {isInventoryLoading ? (
//         <div className="flex items-center gap-2">
//           <Skeleton height={16} width={16} radius="xl" />
//           <Skeleton height={16} width={80} />
//         </div>
//       ) : (inventoryQuantity || 0) > 0 ? (
//         <div className="flex items-center text-green-600 text-sm gap-2">
//           <LuCheck />
//           {showStockQuantityData?.data?.data?.value === "true"
//             ? `${currentVariant?.inventoryQuantity} in stock`
//             : "In stock"}
//         </div>
//       ) : (
//         <div className="flex items-center gap-2 text-red-500 text-sm">
//           <LuX />
//           Sold out
//         </div>
//       )}
//       {/* Desktop View Cart Button */}
//       <div className="md:flex items-center justify-between hidden">
//         <div className="flex flex-col flex-1 max-w-md gap-2">
//           <div className="flex w-full gap-2">
//             {isInventoryLoading ? (
//               <div className="flex w-full gap-2">
//                 <div className="flex flex-1">
//                   <Skeleton height={40} width={65} className="rounded-l-full" />
//                   <Skeleton
//                     height={40}
//                     width="100%"
//                     className="rounded-r-full"
//                   />
//                 </div>
//                 <Skeleton height={40} width={120} className="rounded-full" />
//               </div>
//             ) : (
//               <>
//                 {!isOutOfStock && product?.handle && (
//                   <div className="w-[130px]">
//                     <BuyNow
//                       handler={product.handle}
//                       size="lg"
//                       className="text-center uppercase tracking-wide font-normal text-sm"
//                     />
//                   </div>
//                 )}

//                 <div className="flex flex-1">
//                   <NativeSelect
//                     classNames={{
//                       wrapper: "h-full",
//                       input: `h-full rounded-none rounded-l-full w-[65px] pl-[15px] text-white disabled:cursor-not-allowed ${
//                         isOutOfStock
//                           ? "bg-gray-100 text-gray-500"
//                           : "bg-[#AE235B] hover:bg-[#77183E]"
//                       }`,
//                     }}
//                     rightSection={
//                       <IoChevronDown
//                         className={`w-5 h-5 ${
//                           isOutOfStock ? "text-gray-500" : "text-white"
//                         }`}
//                       />
//                     }
//                     rightSectionWidth={30}
//                     variant="unstyled"
//                     value={quantity}
//                     onChange={(event) => setQuantity(event.currentTarget.value)}
//                     data={safeQuantityOptions}
//                     disabled={isOutOfStock || isItemMoreThan100InCart}
//                   />

//                   <Divider orientation="vertical" />

//                   {isOutOfStock ? (
//                     <Button
//                       disabled
//                       variant="light"
//                       size="lg"
//                       className="w-full rounded-r-full bg-gray-100 text-gray-500 border-none cursor-not-allowed"
//                     >
//                       Sold out
//                     </Button>
//                   ) : (
//                     <Button
//                       onClick={handleAddToBasket}
//                       size="lg"
//                       className="w-full rounded-r-full text-left uppercase tracking-wide font-normal text-sm"
//                       color="primary"
//                       disabled={isItemMoreThan100InCart}
//                     >
//                       Add to Basket
//                     </Button>
//                   )}
//                 </div>
//               </>
//             )}
//           </div>

//           {!isInventoryLoading &&
//             isOutOfStock &&
//             customer?.email &&
//             currentVariant?.id && (
//               <NotifyMeButton
//                 email={customer.email}
//                 variantId={currentVariant.id}
//               />
//             )}
//         </div>

//         {isPriceLoading ? (
//           <Skeleton height={40} width={40} radius="xl" />
//         ) : (
//           <ProductDetailWishlist
//             variantId={currentVariant?.id as string}
//             wishlistCount={wishlistCount}
//             setWishlistCount={setWishlistCount}
//           />
//         )}
//       </div>
//       {/* Mobile View Cart Button */}
//       <div className="bottom-[64px] flex gap-0.5 items-center md:hidden shadow-[0_0px_20px_0px_rgba(0,0,0,0.5)] bg-white z-[10] py-2 fixed left-0 w-full px-2">
//         <div className="flex flex-col flex-1 gap-0.5">
//           <div className="flex w-full gap-0.5">
//             {isInventoryLoading ? (
//               <div className="flex w-full gap-2">
//                 <div className="flex flex-1">
//                   <Skeleton height={32} width={68} className="rounded-l-full" />
//                   <Skeleton
//                     height={32}
//                     width="100%"
//                     className="rounded-r-full"
//                   />
//                 </div>
//                 <Skeleton height={32} width={80} className="rounded-full" />
//               </div>
//             ) : (
//               <>
//                 {!isOutOfStock && product?.handle && (
//                   <div className="w-[100px]">
//                     <BuyNow
//                       handler={product.handle}
//                       size="compact-lg"
//                       className="text-center uppercase tracking-wide font-normal text-sm"
//                     />
//                   </div>
//                 )}

//                 <div className="flex flex-1">
//                   <NativeSelect
//                     classNames={{
//                       wrapper: "h-full",
//                       input: `h-full rounded-none rounded-l-full w-[50px] pl-[15px] disabled:cursor-not-allowed
//               ${
//                 isOutOfStock
//                   ? "bg-gray-100 text-gray-500"
//                   : "bg-[#AE235B] hover:bg-[#77183E] text-white"
//               }`,
//                     }}
//                     rightSection={
//                       <IoChevronDown
//                         className={`w-3 h-3 ${
//                           isOutOfStock ? "text-gray-500" : "text-white"
//                         }`}
//                       />
//                     }
//                     rightSectionWidth={20}
//                     variant="unstyled"
//                     value={quantity}
//                     size="compact-lg"
//                     onChange={(event) => setQuantity(event.currentTarget.value)}
//                     data={safeQuantityOptions}
//                     disabled={isOutOfStock || isItemMoreThan100InCart}
//                   />

//                   {isOutOfStock ? (
//                     <Button
//                       disabled
//                       variant="light"
//                       size="compact-lg"
//                       className="w-full rounded-r-full bg-gray-100 text-gray-500 border-none cursor-not-allowed"
//                     >
//                       Sold out
//                     </Button>
//                   ) : (
//                     <>
//                       <Divider orientation="vertical" />
//                       <Button
//                         onClick={handleAddToBasket}
//                         size="compact-lg"
//                         className="w-full rounded-r-full text-left uppercase tracking-wide font-normal text-sm"
//                         color="primary"
//                         disabled={isItemMoreThan100InCart}
//                       >
//                         Add to Basket
//                       </Button>
//                     </>
//                   )}
//                 </div>
//               </>
//             )}
//           </div>

//           {!isInventoryLoading &&
//             isOutOfStock &&
//             customer?.email &&
//             currentVariant?.id && (
//               <NotifyMeButton
//                 email={customer.email}
//                 variantId={currentVariant.id}
//               />
//             )}
//         </div>

//         {isPriceLoading ? (
//           <Skeleton height={40} width={40} radius="xl" />
//         ) : (
//           <ProductDetailWishlist
//             variantId={currentVariant?.id as string}
//             wishlistCount={wishlistCount}
//             setWishlistCount={setWishlistCount}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;

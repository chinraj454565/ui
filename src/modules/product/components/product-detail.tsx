"use client";
import { useSession } from "@/modules/auth/queries/use-session";
import { useSocket } from "@/modules/common/hooks/use-socket";
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating";
import useSetting from "@/modules/store-settings/queries/use-settings";
import { IProduct, IProductVariant } from "@/modules/types/product";
import Link from "next/link";
import {
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Group,
  NativeSelect,
  NumberInput,
  Rating,
  rem,
  Skeleton,
  Text,
  Tooltip,
} from "@mantine/core";
import { useEffect, useMemo, useState, type FC } from "react";
import { BsCash } from "react-icons/bs";
import { IoChevronDown, IoHeart } from "react-icons/io5";
import { LiaHandHoldingHeartSolid } from "react-icons/lia";
import { LuCheck, LuX } from "react-icons/lu";
import { TfiSupport } from "react-icons/tfi";
import { useCartManager } from "../../cart/queries/use-cart-manager";
import { useOutOfStock } from "../lib/stock";
import { useProduct } from "../provider/product-provider";
import Amount from "./amount";
import BuyNow from "./buy-now";
import NotifyMeButton from "./NotifyMeButton";
import ProductDetailWishlist from "./product-detail-wishlist";
import { useStoreSetting } from "@/providers/store-setting-provider";
import { useCart } from "@/modules/cart/providers/CartProvider";
import { useProductReviews } from "@/modules/product-review/queries/use-product-reviews";
import Image from "next/image";
import RewardPointsDisplay from "./reward-points";
import ProductDescription from "./product-description";

interface ProductDetailProps {}

const ProductDetail: FC<ProductDetailProps> = () => {
  const { product } = useProduct();
  const { customer } = useSession();
  const [quantity, setQuantity] = useState(1);
  const { addItemToCart, cart } = useCart();

  const { title } = useStoreSetting();

  const [wishlistCount, setWishlistCount] = useState<number>(
    product?._count?.lists || 0
  );

  const { data: showStockQuantityData, isLoading: isShowStockQuantityLoading } =
    useSetting({
      key: "show_stock_quantity",
    });
  const { averageRating: averageRatingData, isLoading } = useAverageRating(
    product?.id as string
  );
  const { currentVariant, setCurrentVariant } = useProduct();
  const [inventoryQuantity, setInventoryQuantity] = useState<number | null>(
    currentVariant?.inventoryQuantity ?? null
  );

  const params = {
    page: 1,
    limit: 10,
    search: "",
    searchFields: "",
    sort: "",
  };

  const {
    reviews,
    isLoading: isLoadingReviews,
    meta,
  } = useProductReviews(product?.id as string, params);

  const { emit, on, off, isConnected } = useSocket(
    `${process.env.NEXT_PUBLIC_API_URL}/store/me/product-inventory`
  );

  useEffect(() => {
    if (currentVariant) {
      setInventoryQuantity(currentVariant.inventoryQuantity);
    }
  }, [currentVariant]);

  const isItemMoreThan100InCart = useMemo(() => {
    return (
      (cart?.lineItems?.find((item) => item.variantId === currentVariant?.id)
        ?.quantity ?? 0) >= 100
    );
  }, [cart, currentVariant]);

  const currentVariantInCart = cart?.lineItems?.find(
    (item) => item.variantId === currentVariant?.id
  );

  // Check if adding to cart would violate min/max quantity restrictions
  const isAddToCartDisabled = useMemo(() => {
    if (!currentVariant) return true;

    const currentCartQuantity = currentVariantInCart?.quantity || 0;
    const newTotalQuantity = currentCartQuantity + quantity;

    // Check if already at or over 100 items
    if (isItemMoreThan100InCart) return true;

    // Check minimum quantity restriction (only applies when cart is empty for this variant)
    // 0 or null means no restriction
    if (
      currentVariant.minQuantityPerCart &&
      currentVariant.minQuantityPerCart > 0 &&
      currentCartQuantity === 0 &&
      quantity < currentVariant.minQuantityPerCart
    ) {
      return true;
    }

    // Check maximum quantity restriction
    // 0 or null means no restriction
    if (
      currentVariant.maxQuantityPerCart &&
      currentVariant.maxQuantityPerCart > 0
    ) {
      // Disable if already at max or adding would exceed max
      if (
        currentCartQuantity >= currentVariant.maxQuantityPerCart ||
        newTotalQuantity > currentVariant.maxQuantityPerCart
      ) {
        return true;
      }
    }

    return false;
  }, [currentVariant, currentVariantInCart, quantity, isItemMoreThan100InCart]);

  useEffect(() => {
    if (!currentVariant || !isConnected) return;
    emit("subscribe_to_inventory", currentVariant.id);
    const handleInventoryUpdate = (data: {
      variantId: string;
      quantity: number;
    }) => {
      if (data.variantId === currentVariant.id) {
        setInventoryQuantity(data.quantity);
      }
    };
    on("inventory_update", handleInventoryUpdate);
    return () => {
      emit("unsubscribe_from_inventory", currentVariant.id);
      off("inventory_update", handleInventoryUpdate);
    };
  }, [currentVariant?.id, isConnected, emit, on, off, currentVariant]);

  // Use the utility hook to determine stock status
  const isOutOfStock = useOutOfStock(currentVariant || undefined);

  // Calculate maximum quantity available for purchase
  let maxQuantity =
    inventoryQuantity !== null
      ? inventoryQuantity - (currentVariantInCart?.quantity || 0)
      : 10;

  // Apply maxQuantityPerCart restriction if set (0 or null means no restriction)
  if (
    currentVariant?.maxQuantityPerCart &&
    currentVariant.maxQuantityPerCart > 0
  ) {
    const remainingAllowed =
      currentVariant.maxQuantityPerCart - (currentVariantInCart?.quantity || 0);
    maxQuantity = Math.min(maxQuantity, remainingAllowed);
  }

  // Debug logging
  console.log("Debug quantity calculation:", {
    inventoryQuantity,
    currentVariantInCart: currentVariantInCart?.quantity,
    maxQuantity,
    currentVariant: currentVariant?.id,
  });

  // Generate quantity options based on available stock
  const quantityOptions = Array.from(
    { length: Math.min(Math.max(maxQuantity, 1), 10) },
    (_, i) => i + 1
  ).map((option) => ({
    value: option.toString(),
    label: option.toString(),
  }));

  console.log("Generated quantity options:", quantityOptions);

  // Ensure quantity options always has at least one option for UI consistency
  const safeQuantityOptions =
    quantityOptions.length > 0 ? quantityOptions : [{ value: "1", label: "1" }];

  useEffect(() => {
    if (!currentVariant && product?.variants?.length) {
      setCurrentVariant(product?.variants[0] as unknown as IProductVariant);
    }
  }, [currentVariant, product, setCurrentVariant]);

  useEffect(() => {
    const currentQuantity = quantity;
    if (maxQuantity < currentQuantity || currentQuantity <= 0) {
      setQuantity(maxQuantity > 0 ? 1 : 0);
    }
  }, [maxQuantity, quantity]);

  const handleAddToBasket = () => {
    if (isOutOfStock || !product || !currentVariant) return;

    const currentCartQuantity = currentVariantInCart?.quantity || 0;
    const newTotalQuantity = currentCartQuantity + quantity;

    // Check minimum quantity restriction (0 or null means no restriction)
    if (
      currentVariant.minQuantityPerCart &&
      currentVariant.minQuantityPerCart > 0 &&
      newTotalQuantity < currentVariant.minQuantityPerCart
    ) {
      return; // Button should be disabled in this case
    }

    // Check maximum quantity restriction (0 or null means no restriction)
    if (
      currentVariant.maxQuantityPerCart &&
      currentVariant.maxQuantityPerCart > 0 &&
      newTotalQuantity > currentVariant.maxQuantityPerCart
    ) {
      return; // Button should be disabled in this case
    }

    addItemToCart({
      productId: product.id,
      variantId: currentVariant.id,
      quantity: quantity,
      type: "PRODUCT",
      product: product,
    });
  };

  const InfoBox = ({
    description,
    icon,
  }: {
    description: string;
    icon: React.ReactNode;
  }) => (
    <Card
      shadow="sm"
      padding="sm"
      withBorder
      style={{
        flex: 1,
        maxWidth: "300px",
        display: "flex",
        padding: "18px 7px",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div style={{ marginBottom: "12px", color: "#AE235B", fontSize: "22px" }}>
        {icon}
      </div>
      <Text size="sm" c="dimmed">
        {description}
      </Text>
    </Card>
  );

  const isInventoryLoading = !currentVariant || isShowStockQuantityLoading;
  const isPriceLoading = !currentVariant;
  const isReviewsLoading = isLoading || !product?.id;
  const isLovesCountLoading = !product?._count;

  return (
    <>
      <div className="flex gap-2 px-3 flex-col h-full ">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            {isPriceLoading ? (
              <div className="flex items-center gap-2 w-full">
                <Skeleton height={32} width="80%" />
                <Skeleton height={24} width={50} radius="xl" />
              </div>
            ) : (
              <Tooltip label={product?.title} multiline withArrow>
                <h1 className="text-2xl font-bold max-w-[90%] line-clamp-3 cursor-help mt-4 lg:mt-0">
                  {product?.title}
                </h1>
              </Tooltip>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isReviewsLoading ? (
              <div className="flex items-center gap-1 group">
                <Skeleton height={20} width={100} />
                <Skeleton height={16} width={40} />
                <Skeleton height={16} width={80} />
              </div>
            ) : (
              <div
                className="flex items-center gap-1 group whitespace-nowrap "
                onClick={() => {
                  const el = document.getElementById("related");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <button>
                  <Rating
                    value={averageRatingData?.averageRating || 0}
                    readOnly
                    styles={{
                      root: {},
                      symbolBody: {
                        cursor: "pointer",
                        marginLeft: "5px 0 3px",
                      },
                    }}
                  />
                </button>
                <span className="mx-2 text-xs md:text-sm  cursor-pointer">
                  {averageRatingData?.averageRating?.toFixed(1) || 0} / 5.0
                </span>
                <Divider orientation="vertical" />
                <button
                  className="cursor-pointer ms-2"
                  onClick={() => {
                    const el = document.getElementById("bought-together");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span className="text-xs md:text-sm border-b-2 border-transparent group-hover:border-gray-400 transition">
                    {averageRatingData?.totalReviews || 0} ratings & &nbsp;
                    {reviews?.length} reviews
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
        {isReviewsLoading ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 group">
              <Skeleton height={20} width={100} />
              <Skeleton height={16} width={40} />
              <Skeleton height={16} width={80} />
            </div>
          </div>
        ) : (
          product?.tags &&
          product.tags.length > 0 && (
            <div className="w-full flex flex-wrap gap-2 mt-1 max-w-[80%]">
              {product.tags.slice(0, 3).map((tag, index) => (
                <div
                  key={`tags--${index}`}
                  className="flex items-center gap-2  text-green-800 text-sm font-medium mb-1"
                >
                  <Image
                    src="/images/svg/ok.svg"
                    alt="ok icon"
                    width={16}
                    height={16}
                  />
                  {tag.tag.title}
                </div>
              ))}
            </div>
          )
        )}

        <div className="flex max-w-md flex-col gap-2">
          {isPriceLoading ? (
            <div className="flex flex-col gap-1">
              <div className="flex gap-2 items-center">
                <Skeleton height={32} width={100} />
                <Skeleton height={20} width={80} />
                <Skeleton height={20} width={60} />
              </div>
              <Skeleton height={16} width={150} />
            </div>
          ) : (
            <Amount variant={currentVariant} />
          )}
        </div>

        <RewardPointsDisplay
          amount={currentVariant?.currentPrice ?? 0}
          checkMinCartTotal={false}
        />
        <Divider className="my-3" />

        {/* {isInventoryLoading ? (
        <div className='flex items-center gap-2'>
          <Skeleton height={16} width={16} radius='xl' />
          <Skeleton height={16} width={80} />
        </div>
      ) : (inventoryQuantity || 0) > 0 ? (
        <div className='flex items-center text-green-600 text-sm gap-2'>
          <LuCheck />
          {showStockQuantityData?.data?.data?.value === "true"
            ? `${currentVariant?.inventoryQuantity} in stock`
            : "In stock"}
        </div>
      ) : (
        <div className='flex items-center gap-2 text-red-500 text-sm'>
          <LuX />
          Sold out
        </div>
      )} */}

        {/* Desktop View Cart Button */}
        {/* <div className='md:flex items-center justify-between hidden'>
        <div className='flex flex-col flex-1 max-w-md gap-2'>
          <div className='flex w-full gap-2'>
            {isInventoryLoading ? (
              <div className='flex w-full gap-2'>
                <div className='flex flex-1'>
                  <Skeleton height={40} width={65} className='rounded-l-full' />
                  <Skeleton
                    height={40}
                    width='100%'
                    className='rounded-r-full'
                  />
                </div>
                <Skeleton height={40} width={120} className='rounded-full' />
              </div>
            ) : (
              <>
                {!isOutOfStock && product?.handle && (
                  <div className='w-[130px]'>
                    <BuyNow
                      handler={product.handle}
                      size='lg'
                      className='text-center uppercase tracking-wide font-normal text-sm'
                    />
                  </div>
                )}

                <div className='flex flex-1'>
                  <NativeSelect
                    classNames={{
                      wrapper: "h-full",
                      input: `h-full rounded-none rounded-l-full w-[65px] pl-[15px] text-white disabled:cursor-not-allowed ${
                        isOutOfStock
                          ? "bg-gray-100 text-gray-500"
                          : "bg-[#AE235B] hover:bg-[#77183E]"
                      }`,
                    }}
                    rightSection={
                      <IoChevronDown
                        className={`w-5 h-5 ${
                          isOutOfStock ? "text-gray-500" : "text-white"
                        }`}
                      />
                    }
                    rightSectionWidth={30}
                    variant='unstyled'
                    value={quantity}
                    onChange={(event) => setQuantity(event.currentTarget.value)}
                    data={safeQuantityOptions}
                    disabled={isOutOfStock || isAddToCartDisabled}
                  />

                  <Divider orientation='vertical' />

                  {isOutOfStock ? (
                    <Button
                      disabled
                      variant='light'
                      size='lg'
                      className='w-full rounded-r-full bg-gray-100 text-gray-500 border-none cursor-not-allowed'
                    >
                      Sold out
                    </Button>
                  ) : (
                    <Button
                      onClick={handleAddToBasket}
                      size='lg'
                      className='w-full rounded-r-full text-left uppercase tracking-wide font-normal text-sm'
                      color='primary'
                      disabled={isAddToCartDisabled}
                    >
                      Add to Basket
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>

          {!isInventoryLoading &&
            isOutOfStock &&
            customer?.email &&
            currentVariant?.id && (
              <NotifyMeButton
                email={customer.email}
                variantId={currentVariant.id}
              />
            )}
        </div>

        {isPriceLoading ? (
          <Skeleton height={40} width={40} radius='xl' />
        ) : (
          <ProductDetailWishlist
            variantId={currentVariant?.id as string}
            wishlistCount={wishlistCount}
            setWishlistCount={setWishlistCount}
          />
        )}
      </div> */}

        <div className="flex w-full gap-4 items-center">
          {/* Quantity Selector */}
          <div className="flex items-center border border-gray-300  overflow-hidden px-2 rounded-sm">
            <Button
              variant="subtle"
              size="md"
              px={0}
              className="w-10 h-[42px] text-lg"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity == 0 || isOutOfStock || isAddToCartDisabled}
              styles={{
                root: {
                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "transparent",
                    color: "inherit",
                  },
                },
              }}
            >
              −
            </Button>

            <input
              type="string"
              min={1}
              max={100}
              value={quantity}
              disabled={isOutOfStock || isAddToCartDisabled}
              className="w-12 h-[42px] text-center text-sm focus:outline-none   border-gray-300"
            />

            <Button
              variant="subtle"
              size="md"
              px={0}
              className="w-10 h-[42px] text-lg"
              onClick={() => setQuantity((prev) => Math.min(100, prev + 1))}
              disabled={quantity >= 100 || isOutOfStock || isAddToCartDisabled}
              styles={{
                root: {
                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "transparent",
                    color: "inherit",
                  },
                },
              }}
            >
              +
            </Button>
          </div>

          {/* Add To Bag */}
          <Button
            onClick={handleAddToBasket}
            fullWidth
            size="md"
            radius="sm"
            h={42}
            className="tracking-wide font-medium text-sm"
            color="primary"
            disabled={isOutOfStock || isAddToCartDisabled}
            style={{ textTransform: "uppercase" }}
          >
            Add to Bag
          </Button>
        </div>

        {/* Mobile View Cart Button */}
        {/* <div className='bottom-[64px] flex gap-0.5 items-center md:hidden shadow-[0_0px_20px_0px_rgba(0,0,0,0.5)] bg-white z-[10] py-2 fixed left-0 w-full px-2'>
          <div className='flex flex-col flex-1 gap-0.5'>
            <div className='flex w-full gap-0.5'>
              {isInventoryLoading ? (
                <div className='flex w-full gap-2'>
                  <div className='flex flex-1'>
                    <Skeleton
                      height={32}
                      width={68}
                      className='rounded-l-full'
                    />
                    <Skeleton
                      height={32}
                      width='100%'
                      className='rounded-r-full'
                    />
                  </div>
                  <Skeleton height={32} width={80} className='rounded-full' />
                </div>
              ) : (
                <>
                  {!isOutOfStock && product?.handle && (
                    <div className='w-[100px]'>
                      <BuyNow
                        handler={product.handle}
                        size='compact-lg'
                        className='text-center uppercase tracking-wide font-normal text-sm'
                      />
                    </div>
                  )}

                  <div className='flex flex-1'>
                    <NativeSelect
                      classNames={{
                        wrapper: "h-full",
                        input: `h-full rounded-none rounded-l-full w-[50px] pl-[15px] disabled:cursor-not-allowed
              ${
                isOutOfStock
                  ? "bg-gray-100 text-gray-500"
                  : "bg-[#AE235B] hover:bg-[#77183E] text-white"
              }`,
                      }}
                      rightSection={
                        <IoChevronDown
                          className={`w-3 h-3 ${
                            isOutOfStock ? "text-gray-500" : "text-white"
                          }`}
                        />
                      }
                      rightSectionWidth={20}
                      variant='unstyled'
                      value={quantity}
                      size='compact-lg'
                      onChange={(event) =>
                        setQuantity(Number(event.target.value))
                      }
                      data={safeQuantityOptions}
                      disabled={isOutOfStock || isAddToCartDisabled}
                    />

                    {isOutOfStock ? (
                      <Button
                        disabled
                        variant='light'
                        size='compact-lg'
                        className='w-full rounded-r-full bg-gray-100 text-gray-500 border-none cursor-not-allowed'
                      >
                        Sold out
                      </Button>
                    ) : (
                      <>
                        <Divider orientation='vertical' />
                        <Button
                          onClick={handleAddToBasket}
                          size='compact-lg'
                          className='w-full rounded-r-full text-left uppercase tracking-wide font-normal text-sm'
                          color='primary'
                          disabled={isAddToCartDisabled}
                        >
                          Add to Basket
                        </Button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>

            {!isInventoryLoading &&
              isOutOfStock &&
              customer?.email &&
              currentVariant?.id && (
                <NotifyMeButton
                  email={customer.email}
                  variantId={currentVariant.id}
                />
              )}
          </div>

          {isPriceLoading ? (
            <Skeleton height={40} width={40} radius='xl' />
          ) : (
            <ProductDetailWishlist
              variantId={currentVariant?.id as string}
              wishlistCount={wishlistCount}
              setWishlistCount={setWishlistCount}
            />
          )}
        </div> */}
      </div>
    </>
  );
};

export default ProductDetail;

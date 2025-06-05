"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { useReward } from "@/modules/common/hooks/use-reward"
import { useSocket } from "@/modules/common/hooks/use-socket"
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { IProduct, IProductVariant } from "@/modules/types/product"
import {
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Rating,
  Skeleton,
  Text,
  Tooltip,
} from "@mantine/core"
import { useEffect, useMemo, useState, type FC } from "react"
import { BsCash } from "react-icons/bs"
import { IoHeart } from "react-icons/io5"
import { LiaHandHoldingHeartSolid } from "react-icons/lia"
import { LuCheck, LuX } from "react-icons/lu"
import { TfiSupport } from "react-icons/tfi"
import { useCartManager } from "../../cart/queries/use-cart-manager"
import { useProduct } from "../provider/product-provider"
import Amount from "./amount"
import NotifyMeButton from "./NotifyMeButton"
import ProductDetailWishlist from "./product-detail-wishlist"

interface ProductDetailProps {}

const ProductDetail: FC<ProductDetailProps> = () => {
  const { product } = useProduct()
  const { customer } = useSession()
  const [quantity, setQuantity] = useState("1")
  const { addItemToCart, cart } = useCartManager()
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({})
  const [wishlistCount, setWishlistCount] = useState<number>(
    product?._count?.lists || 0
  )
  const { data: showStockQuantityData, isLoading: isShowStockQuantityLoading } =
    useSetting({
      key: "show_stock_quantity",
    })
  const { averageRating: averageRatingData, isLoading } = useAverageRating(
    product?.id as string
  )
  const { currentVariant, setCurrentVariant } = useProduct()
  const [inventoryQuantity, setInventoryQuantity] = useState<number | null>(
    currentVariant?.inventoryQuantity ?? null
  )
  const { emit, on, off, isConnected } = useSocket(
    `${process.env.NEXT_PUBLIC_API_URL}/store/me/product-inventory`
  )

  useEffect(() => {
    if (currentVariant) {
      setInventoryQuantity(currentVariant.inventoryQuantity)
    }
  }, [currentVariant])

  const isItemMoreThan100InCart = useMemo(() => {
    return (
      (cart?.lineItems?.find((item) => item.variantId === currentVariant?.id)
        ?.quantity ?? 0) >= 100
    )
  }, [cart, currentVariant])

  useEffect(() => {
    if (!currentVariant || !isConnected) return
    emit("subscribe_to_inventory", currentVariant.id)
    const handleInventoryUpdate = (data: {
      variantId: string
      quantity: number
    }) => {
      if (data.variantId === currentVariant.id) {
        setInventoryQuantity(data.quantity)
      }
    }
    on("inventory_update", handleInventoryUpdate)
    return () => {
      emit("unsubscribe_from_inventory", currentVariant.id)
      off("inventory_update", handleInventoryUpdate)
    }
  }, [currentVariant?.id, isConnected, emit, on, off, currentVariant])

  const currentVariantInCart = cart?.lineItems?.find(
    (item) => item.variantId === currentVariant?.id
  )
  const resolvedInventory = inventoryQuantity ?? 0
  // const isOutOfStock = true
  // const isOutOfStock = resolvedInventory <= 0 || (currentVariantInCart?.quantity ?? 0) >= resolvedInventory
  // const maxQuantity =
  //   inventoryQuantity !== null
  //     ? inventoryQuantity - (currentVariantInCart?.quantity || 0)
  //     : 10

  const isOutOfStock = true // For consistency with provided code
  const maxQuantity = 0 // For consistency with provided code

  useEffect(() => {
    if (currentVariant) {
      const newSelectedOptions: Record<string, string> = {}
      product?.options.forEach((option) => {
        const value = option.values.find(
          (v) => v.variantId === currentVariant.id
        )
        if (value) {
          newSelectedOptions[option.title] = value.value
        }
      })
      setSelectedOptions(newSelectedOptions)
    }
  }, [currentVariant, product?.options])

  useEffect(() => {
    if (!currentVariant && product?.variants?.length) {
      setCurrentVariant(product?.variants[0] as unknown as IProductVariant)
    }
  }, [currentVariant, product, setCurrentVariant])

  useEffect(() => {
    if (maxQuantity < parseInt(quantity)) {
      setQuantity("1")
    }
  }, [maxQuantity, quantity])

  const handleAddToBasket = () => {
    if (isOutOfStock) return
    addItemToCart(
      customer?.id
        ? (currentVariant?.id as unknown as string)
        : {
            selectedVariant: currentVariant as unknown as IProductVariant & {
              price: number
            },
            product: product as IProduct,
          },
      product?.id ?? "",
      parseInt(quantity)
    )
  }

  const { rewardPoint, isRewartPointLoading } = useReward({
    amount: currentVariant?.currentPrice ?? 0,
  })

  const InfoBox = ({
    description,
    icon,
  }: {
    description: string
    icon: React.ReactNode
  }) => (
    <Card
      shadow='sm'
      padding='sm'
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
      <Text size='sm' c='dimmed'>
        {description}
      </Text>
    </Card>
  )

  const isInventoryLoading = !currentVariant || isShowStockQuantityLoading
  const isPriceLoading = !currentVariant
  const isReviewsLoading = isLoading || !product?.id
  const isLovesCountLoading = !product?._count

  return (
    <div className='flex gap-2 px-3 flex-col h-full justify-between'>
      <div className='flex flex-col gap-2'>
        <div className='flex items-center gap-2 overflow-hidden'>
          {isPriceLoading ? (
            <div className='flex items-center gap-2 w-full'>
              <Skeleton height={32} width='80%' />
              <Skeleton height={24} width={50} radius='xl' />
            </div>
          ) : (
            <>
              <Tooltip label={product?.title} multiline withArrow>
                <h1 className='text-2xl font-bold max-w-[90%] line-clamp-3 cursor-help'>
                  {product?.title}
                </h1>
              </Tooltip>
              {currentVariant &&
                currentVariant.originalPrice &&
                currentVariant.currentPrice &&
                currentVariant.originalPrice > currentVariant.currentPrice && (
                  <Badge
                    color='red'
                    variant='filled'
                    classNames={{
                      label: "overflow-visible text",
                    }}
                    className='uppercase'
                  >
                    Sale
                  </Badge>
                )}
            </>
          )}
        </div>
        <div className='flex items-center gap-2'>
          {isReviewsLoading ? (
            <div className='flex items-center gap-1 group'>
              <Skeleton height={20} width={100} />
              <Skeleton height={16} width={40} />
              <Skeleton height={16} width={80} />
            </div>
          ) : (
            <div
              className='flex items-center gap-1 group'
              onClick={() => {
                const el = document.getElementById("related")
                el?.scrollIntoView({ behavior: "smooth" })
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
              <span className='text-sm text-gray-500 cursor-pointer'>
                {averageRatingData?.averageRating?.toFixed(1) || 0}/5.0
              </span>
              <button
                className='cursor-pointer'
                onClick={() => {
                  const el = document.getElementById("related")
                  el?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                <span className='text-sm text-gray-500 border-b-2 border-transparent group-hover:border-gray-400 transition'>
                  ({averageRatingData?.totalReviews || 0} ratings)
                </span>
              </button>
            </div>
          )}
          <Divider orientation='vertical' />
          {isLovesCountLoading ? (
            <div className='flex items-center'>
              <Skeleton height={16} width={16} radius='xl' className='mr-1' />
              <Skeleton height={16} width={60} />
            </div>
          ) : (
            <div className='flex items-center'>
              <IoHeart className='w-4 h-4 text-gray-600' />
              <span className='ml-1 text-sm whitespace-nowrap text-gray-600'>
                {Intl.NumberFormat("en-US", {
                  notation: "compact",
                }).format(wishlistCount)}{" "}
                loves
              </span>
            </div>
          )}
        </div>
      </div>

      <p className='text-sm text-gray-500'>
        {isLoading || rewardPoint === undefined || rewardPoint === null ? (
          <Skeleton height={10} width={100} />
        ) : (
          <>
            Earn <strong className='font-bold'>{rewardPoint}</strong> Reward
            Points
          </>
        )}
      </p>

      <div className='flex max-w-md flex-col gap-2'>
        {isPriceLoading ? (
          <div className='flex flex-col gap-1'>
            <div className='flex gap-2 items-center'>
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

      <Box
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "6px",
          flexWrap: "wrap",
          margin: "20px 0",
          maxWidth: "100%",
        }}
      >
        {isPriceLoading ? (
          <>
            <Skeleton height={80} width='30%' radius='sm' />
            <Skeleton height={80} width='30%' radius='sm' />
            <Skeleton height={80} width='30%' radius='sm' />
          </>
        ) : (
          <>
            <InfoBox
              description='Earn points with Beauty Barn Rewards'
              icon={<BsCash />}
            />
            <InfoBox
              description='The Beauty Barn Guarantee'
              icon={<LiaHandHoldingHeartSolid />}
            />
            <InfoBox
              description='Bespoke Skincare Consultation'
              icon={<TfiSupport />}
            />
          </>
        )}
      </Box>

      {isInventoryLoading ? (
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
      )}

      {/* Desktop View Cart Button */}
      <div className='hidden md:flex items-center justify-between'>
        <div className='flex flex-col flex-1 max-w-md gap-2'>
          {isInventoryLoading ? (
            <Skeleton height={40} width='100%' className='rounded-full' />
          ) : isOutOfStock ? (
            <>
              <Button
                disabled
                variant='light'
                size='lg'
                className='w-full h-[48px] rounded-full bg-gray-300 text-gray-700 border-none cursor-not-allowed text-sm md:text-base'
              >
                Sold Out
              </Button>
              {customer?.email && currentVariant?.id && (
                <NotifyMeButton
                  email={customer.email}
                  variantId={currentVariant.id}
                  className='w-full h-[48px] rounded-full text-sm md:text-base'
                />
              )}
            </>
          ) : (
            <Button
              onClick={handleAddToBasket}
              size='lg'
              className='w-full h-[48px] rounded-full text-left uppercase tracking-wide font-normal text-sm md:text-base'
              color='primary'
              disabled={isItemMoreThan100InCart}
            >
              Add to Basket
            </Button>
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
      </div>

      {/* Mobile View Cart Button */}
      <div className='fixed bottom-[64px] left-0 w-full px-4 md:px-10 flex gap-2 items-center bg-white shadow-[0_0px_20px_0px_rgba(0,0,0,0.5)] z-[10] py-2 md:hidden'>
        <div className='flex flex-1 gap-2'>
          {isInventoryLoading ? (
            <Skeleton height={40} width='100%' className='rounded-full' />
          ) : isOutOfStock && customer?.email && currentVariant?.id ? (
            <div className='flex flex-1 gap-2'>
              <Button
                disabled
                variant='light'
                size='compact-lg'
                className='flex-1 h-[40px] rounded-full bg-gray-300 text-gray-700 border-none cursor-not-allowed text-sm'
              >
                Sold Out
              </Button>
              <NotifyMeButton
                email={customer.email}
                variantId={currentVariant.id}
                className='flex-1 h-[40px] rounded-full text-sm'
              />
            </div>
          ) : (
            <Button
              onClick={handleAddToBasket}
              size='compact-lg'
              className='w-full h-[40px] rounded-full text-left uppercase tracking-wide font-normal text-sm'
              color='primary'
              disabled={isItemMoreThan100InCart}
            >
              Add to Basket
            </Button>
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
      </div>
    </div>
  )
}

export default ProductDetail

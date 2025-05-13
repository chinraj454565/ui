"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating"
import { IProduct, IProductVariant } from "@/modules/types/product"
import {
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Group,
  NativeSelect,
  Rating,
  Text,
  Tooltip,
} from "@mantine/core"

import { useSocket } from "@/modules/common/hooks/use-socket"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { useEffect, useState, type FC } from "react"
import { FaCheck } from "react-icons/fa6"
import { IoChevronDown, IoHeart } from "react-icons/io5"
import { LuCheck, LuX } from "react-icons/lu"
import { useCartManager } from "../../cart/queries/use-cart-manager"
import { renderOptionValues } from "../lib/render-option-value"
import { useProduct } from "../provider/product-provider"
import Amount from "./amount"
import ProductDetailWishlist from "./product-detail-wishlist"
import NotifyMeButton from "./NotifyMeButton"
import { BsCash } from "react-icons/bs"
import { LiaHandHoldingHeartSolid } from "react-icons/lia"
import { TfiSupport } from "react-icons/tfi"

interface ProductDetailProps {}

const ProductDetail: FC<ProductDetailProps> = () => {
  const { product } = useProduct()

  console.log("Product===============", product)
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
  const [hoverVariant, setHoverVariant] = useState<IProductVariant | null>(null)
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

  useEffect(() => {
    if (!currentVariant || !isConnected) return

    // Subscribe to inventory updates
    emit("subscribe_to_inventory", currentVariant.id)

    // Listen for inventory updates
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

  const isOutOfStock =
    resolvedInventory <= 0 ||
    (currentVariantInCart?.quantity ?? 0) >= resolvedInventory

  const maxQuantity =
    inventoryQuantity !== null
      ? inventoryQuantity - (currentVariantInCart?.quantity || 0)
      : 10

  const quantityOptions = Array.from(
    { length: Math.min(10, Math.max(0, maxQuantity)) },
    (_, i) => (i + 1).toString()
  )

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
    // Reset quantity if it's more than available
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

  const InfoBox = ({
    description,
    icon,
  }: {
    title: string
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
        padding: "18px 7px 18px 7px",
        // flexDirection: "column",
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

  return (
    <div className='flex gap-2 px-3 flex-col h-full justify-between'>
      <div className='flex flex-col gap-2'>
        <div className='flex items-center gap-2  overflow-hidden'>
          <Tooltip label={product?.title} multiline withArrow>
            <h1 className='text-2xl font-bold max-w-full line-clamp-3 cursor-help'>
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
        </div>
        <div className='flex items-center gap-2'>
          {/* Group hover only on stars */}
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

          <Divider orientation='vertical' />

          <div className='flex items-center'>
            <IoHeart className='w-4 h-4 text-gray-600' />
            <span className='ml-1 text-sm whitespace-nowrap text-gray-600'>
              {Intl.NumberFormat("en-US", {
                notation: "compact",
              }).format(wishlistCount)}{" "}
              loves
            </span>
          </div>
        </div>

        {/* <p className='text-sm text-gray-500 font-medium'>
          Highly rated by customers for:{" "}
          <strong className='text-primary'>smell, satisfaction, frizz</strong>
        </p> */}
        {/* <div className='flex gap-2'>
          <p className='text-sm text-gray-500 font-medium'>
            <button className='underline'>Ask Questions</button>
            (343 Questions)
          </p>
          <Divider orientation='vertical' />
          <div className='flex items-center'>
            <IoHeart className='w-5 h-5' />
            <span className='text-sm text-gray-500 font-medium'>53K</span>
          </div>
        </div> */}
      </div>
      <div className='flex max-w-md flex-col gap-2'>
        <Amount variant={currentVariant} />
      </div>

      <div className='mt-4'>
        {/* <div className='flex gap-2'>
          {renderOptionValues(hoverVariant || currentVariant)}
        </div> */}

        {/* <div className='flex gap-2'>
					{product?.options
						.find((option) => option.title.toLowerCase() === 'color')
						?.values.map((value) => (
							<ColorSwatch
								key={value.id}
								color={value.value}
								size={24}
								className={cn(
									'cursor-pointer border-2',
									selectedOptions['Color'] === value.value
										? 'border-primary'
										: 'border-transparent'
								)}
								onClick={() => handleOptionChange('Color', value.value)}
							/>
						))}
				</div> */}
      </div>
      {/* <div className='mt-4 gap-2 flex flex-wrap'>
        {product?.variants?.map((variant) => {
          const isSelected =
            product?.variants.length > 1
              ? currentVariant?.id === variant?.id
              : product?.variants[0]

          return (
            <div
              key={variant?.id}
              className={`relative cursor-pointer w-fit rounded border-2 p-2 transition
          ${isSelected ? "border-pink-500" : "border-gray-300"}`}
              onClick={() => setCurrentVariant(variant)}
            >
              {isSelected && (
                <div className='absolute top-1 right-1 bg-pink-500 text-white rounded-full p-[2px]'>
                  <FaCheck size={10} />
                </div>
              )}

              {variant?.optionValues?.map((optionValue) => (
                <div key={optionValue.id} className='text-center'>
                  <p className='text-sm text-gray-500 capitalize'>
                    {optionValue.productOption.title}
                  </p>
                  <p className='text-sm text-gray-500 capitalize'>
                    {optionValue.value}
                  </p>
                </div>
              ))}
            </div>
          )
        })}
      </div> */}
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
        <InfoBox
          title=''
          description='Earn points with Beauty Barn Rewards'
          icon={<BsCash />}
        />
        <InfoBox
          title=''
          description='The Beauty Barn Guarantee'
          icon={<LiaHandHoldingHeartSolid />}
        />
        <InfoBox
          title='Bespoke Skincare Consultation'
          description='Bespoke Skincare Consultation'
          icon={<TfiSupport />}
        />
      </Box>
      {(inventoryQuantity || 0) > 0 ? (
        <div className='flex items-center text-green-600 text-sm gap-2'>
          <LuCheck />
          {showStockQuantityData?.data?.data?.value === "true"
            ? `${currentVariant?.inventoryQuantity} in stock`
            : "In stock"}
        </div>
      ) : (
        <div className='flex items-center gap-2 text-red-500 text-sm'>
          <LuX />
          Out of stock
        </div>
      )}

      <div className='md:flex items-center justify-between hidden'>
        <div className='flex flex-col flex-1 max-w-md gap-2'>
          <div className='flex w-full'>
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
              variant='unstyled'
              value={quantity}
              onChange={(event) => setQuantity(event.currentTarget.value)}
              data={quantityOptions}
              disabled={isOutOfStock}
            />

            <Divider orientation='vertical' />

            {isOutOfStock ? (
              <Button
                disabled
                variant='light'
                size='lg'
                className='w-full rounded-r-full bg-gray-100 text-gray-500 border-none cursor-not-allowed'
              >
                Out of Stock
              </Button>
            ) : (
              <Button
                onClick={handleAddToBasket}
                size='lg'
                className='w-full rounded-r-full text-left uppercase tracking-wide font-normal text-sm'
                color='primary'
              >
                Add to Basket
              </Button>
            )}
          </div>

          {isOutOfStock && customer?.email && currentVariant?.id && (
            <NotifyMeButton
              email={customer.email}
              variantId={currentVariant.id}
            />
          )}
        </div>

        <ProductDetailWishlist
          variantId={currentVariant?.id as string}
          wishlistCount={wishlistCount}
          setWishlistCount={setWishlistCount}
        />
      </div>

      <div className='bottom-[64px] flex gap-2 items-center md:hidden shadow-[0_0px_20px_0px_rgba(0,0,0,0.5)] bg-white z-[10] py-2 fixed left-0 w-full px-10'>
        <div className='flex flex-col flex-1 gap-2'>
          <div className='flex w-full'>
            <NativeSelect
              classNames={{
                wrapper: "h-full",
                input: `h-full rounded-none rounded-l-full w-[68px] pl-[15px] disabled:cursor-not-allowed
        ${
          isOutOfStock
            ? "bg-gray-100 text-gray-500"
            : "bg-[#AE235B] hover:bg-[#77183E] text-white"
        }`,
              }}
              rightSection={
                <IoChevronDown
                  className={`w-5 h-5 ${
                    isOutOfStock ? "text-gray-500" : "text-white"
                  }`}
                />
              }
              variant='unstyled'
              value={quantity}
              onChange={(event) => setQuantity(event.currentTarget.value)}
              data={quantityOptions}
              disabled={isOutOfStock}
            />

            <Divider orientation='vertical' />

            {isOutOfStock ? (
              <Button
                disabled
                variant='light'
                size='lg'
                className='w-full rounded-r-full bg-gray-100 text-gray-500 border-none cursor-not-allowed'
              >
                Out of Stock
              </Button>
            ) : (
              <Button
                onClick={handleAddToBasket}
                size='lg'
                className='w-full rounded-r-full text-left uppercase tracking-wide font-normal text-sm'
                color='primary'
              >
                Add to Basket
              </Button>
            )}
          </div>

          {isOutOfStock && customer?.email && currentVariant?.id && (
            <NotifyMeButton
              email={customer.email}
              variantId={currentVariant.id}
            />
          )}
        </div>

        <ProductDetailWishlist
          variantId={currentVariant?.id as string}
          wishlistCount={wishlistCount}
          setWishlistCount={setWishlistCount}
        />
      </div>
    </div>
  )
}

export default ProductDetail

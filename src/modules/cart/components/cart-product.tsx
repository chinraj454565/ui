import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import ProductImage from "@/modules/product/components/product-image"
import { useOutOfStockForCart } from "@/modules/product/lib/stock"
import { ILineItem } from "@/modules/types/cart"
import { IProductOptionValue, IProductVariant } from "@/modules/types/product"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon, Badge, Button, Indicator, Text } from "@mantine/core"
import { modals } from "@mantine/modals"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Link from "next/link"
import type { FC } from "react"
import { IoTrashOutline } from "react-icons/io5"
import { toast } from "react-toastify"
import { useCartManager } from "../queries/use-cart-manager"
import Image from "next/image"

interface CartProductProps {
  lineItem: ILineItem
}

const CartProduct: FC<CartProductProps> = (props) => {
  const { lineItem } = props
  const variant = lineItem?.productVariant
  const { cart, updateCartItemQuantity, removeCartItem } = useCartManager()
  const queryClient = useQueryClient()
  const { customer } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const isOutOfStock = useOutOfStockForCart(variant)

  const { data: isProductInWishList } = useIsProductInWishList(
    lineItem?.variantId
  )

  const renderOptionValues = (variant: IProductVariant | null) => {
    if (!variant) return null

    return variant?.optionValues?.map((optionValue: IProductOptionValue) => (
      <div key={optionValue.id} className='mb-2'>
        <p className='text-sm text-gray-500 font-medium'>
          {optionValue?.productOption?.title}:
          <span className='ml-2 text-gray-700'>{optionValue?.value}</span>
        </p>
      </div>
    ))
  }

  const addCartItemToWishlistMutation = useMutation({
    mutationFn: (data: { lineItemId: string; variantId: string }) => {
      return api.cart.addItemToWishlist({
        id: cart?.id as string,
        lineItemId: data.lineItemId,
        variantId: data.variantId,
      })
    },
    onSuccess: (response) => {
      toast.success("Item added to wishlist successfully")
      queryClient.invalidateQueries({
        queryKey: ["wish-lists"],
        refetchType: "all",
      })
      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      })
    },
  })

  return (
    <div className='grid md:grid-cols-[1fr_300px] pt-5 w-full grid-cols-1 p-3'>
      <div className='pr-4 space-y-3'>
        <div className='flex gap-2'>
          <div className='md:w-[190px] w-[74px] h-[74px] md:h-[190px] rounded-2xl	'>
            <ProductImage
              thumbnail={lineItem?.product?.thumbnail!}
              images={lineItem?.product?.images!}
              currentVariant={variant}
              className='rounded-2xl	 w-full h-full object-cover'
              width={300}
              height={300}
              alt={lineItem?.title as string}
              quality={100}
            />
          </div>
          <div className='flex flex-col justify-between flex-1'>
            <div>
              <Link
                href={`/product/${lineItem?.product?.handle}`}
                className='text-sm'
              >
                <strong className='text-xs md:text-sm'>
                  {lineItem?.product?.title}
                </strong>
              </Link>

              <p className='mt-3 '>
                <strong>₹{variant?.currentPrice}</strong>
              </p>

              {lineItem.freeGiftId && (
                <Badge className='mt-3' color='green'>
                  Free Gift
                </Badge>
              )}
              {isOutOfStock && (
                <Badge className='mt-3' color='red'>
                  Sold out
                </Badge>
              )}
            </div>
            {!lineItem.freeGiftId && (
              <div className='mt-auto hidden lg:flex justify-between items-center'>
                {/* Quantity UI */}
                <div className='items-center flex gap-3'>
                  <div className='flex items-center border border-gray-300 overflow-hidden px-2 rounded-sm'>
                    <Button
                      variant='subtle'
                      size='md'
                      px={0}
                      className='w-8 h-[42px] text-lg'
                      onClick={() => {
                        const newQuantity = Math.max(1, lineItem.quantity - 1)
                        updateCartItemQuantity(
                          lineItem.id,
                          newQuantity,
                          lineItem?.product as any
                        )
                      }}
                      disabled={lineItem.quantity <= 1 || isOutOfStock}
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
                      type='number'
                      min={1}
                      max={100}
                      value={lineItem.quantity}
                      disabled={isOutOfStock}
                      className='w-12 h-[42px] text-center text-sm focus:outline-none border-gray-300'
                      onChange={(e) => {
                        const newQuantity = parseInt(e.target.value, 10)
                        if (!isNaN(newQuantity)) {
                          updateCartItemQuantity(
                            lineItem.id,
                            newQuantity,
                            lineItem?.product as any
                          )
                        }
                      }}
                    />

                    <Button
                      variant='subtle'
                      size='md'
                      px={0}
                      className='w-8 h-[42px] text-lg'
                      onClick={() => {
                        const newQuantity = Math.min(100, lineItem.quantity + 1)
                        updateCartItemQuantity(
                          lineItem.id,
                          newQuantity,
                          lineItem?.product as any
                        )
                      }}
                      disabled={lineItem.quantity >= 100 || isOutOfStock}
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

                  {/* Delete icon */}
                  <ActionIcon
                    variant='transparent'
                    onClick={() =>
                      modals.openConfirmModal({
                        title: "Remove item from cart",
                        children: (
                          <Text>
                            Are you sure you want to remove this item from your
                            cart?
                          </Text>
                        ),
                        labels: {
                          confirm: "Remove",
                          cancel: "Cancel",
                        },
                        onConfirm: () => {
                          removeCartItem(lineItem?.id, lineItem?.product as any)
                        },
                      })
                    }
                    color='gray'
                    size='sm'
                    radius='xl'
                  >
                    <Image
                      src='/svg/delete.svg'
                      alt='ok icon'
                      width={16}
                      height={16}
                    />
                  </ActionIcon>
                </div>
              </div>
            )}
          </div>
        </div>
        {!lineItem.freeGiftId && (
          <div className=' mt-auto flex lg:hidden justify-between items-center'>
            <div className='items-center flex gap-2'>
              <select
                value={lineItem?.quantity}
                onChange={(e) => {
                  const newQuantity = parseInt(e.target.value, 10)
                  updateCartItemQuantity(
                    lineItem.id,
                    newQuantity,
                    lineItem?.product! as any
                  )
                }}
                className='text-xs border w-[40px] py-1 px-2 rounded-full'
              >
                {Array.from(
                  { length: Math.max(10, lineItem?.quantity || 0) },
                  (_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1}
                    </option>
                  )
                )}
              </select>
              <ActionIcon
                onClick={() => {
                  modals.openConfirmModal({
                    title: "Remove item from cart",
                    children: (
                      <Text>
                        Are you sure you want to remove this item from your
                        cart?
                      </Text>
                    ),
                    labels: {
                      confirm: "Remove",
                      cancel: "Cancel",
                    },
                    onConfirm: () => {
                      removeCartItem(lineItem?.id, lineItem?.product! as any)
                    },
                  })
                }}
                variant='outline'
                color='gray'
                size='sm'
                radius='xl'
              >
                <IoTrashOutline className=' w-4 h-4' />
              </ActionIcon>
            </div>
            {!isProductInWishList && (
              <div className='gap-3 flex'>
                <Button
                  className=''
                  variant='outline'
                  color='gray'
                  size='compact-xs'
                  radius='xl'
                  onClick={(e) =>
                    customer?.id
                      ? addCartItemToWishlistMutation.mutate({
                          lineItemId: lineItem?.id,
                          variantId: lineItem?.productVariant?.id,
                        })
                      : setCurrentView("sign-in-email")
                  }
                >
                  Move to loves
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default CartProduct

import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import ProductImage from "@/modules/product/components/product-image"
import { useOutOfStockForCart } from "@/modules/product/lib/stock"
import { ILineItem } from "@/modules/types/cart"
import { IProductOptionValue, IProductVariant } from "@/modules/types/product"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon, Badge, Button, Indicator } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Link from "next/link"
import type { FC } from "react"
import { IoTrashOutline } from "react-icons/io5"
import { toast } from "react-toastify"
import { useCartManager } from "../queries/use-cart-manager"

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
          <Indicator label={lineItem?.quantity} size={20} className='z-10'>
            <div className='md:w-[190px] w-[74px] h-[74px] md:h-[190px]'>
              <ProductImage
                thumbnail={lineItem?.product?.thumbnail!}
                images={lineItem?.product?.images!}
                currentVariant={variant}
                className='rounded-lg w-full h-full object-cover'
                width={300}
                height={300}
                alt={lineItem?.title as string}
                quality={100}
              />
            </div>
          </Indicator>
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

              {renderOptionValues(variant)}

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
                  Out of Stock
                </Badge>
              )}
            </div>
            {!lineItem.freeGiftId && (
              <div className=' mt-auto hidden lg:flex justify-between items-center'>
                <div className='items-center flex gap-2'>
                  <select
                    value={lineItem?.quantity}
                    onChange={(e) => {
                      const newQuantity = parseInt(e.target.value, 10)
                      updateCartItemQuantity(lineItem.id, newQuantity)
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
                    variant='outline'
                    onClick={(e) => {
                      removeCartItem(lineItem?.id)
                    }}
                    color='gray'
                    size='sm'
                    radius='xl'
                  >
                    <IoTrashOutline className=' w-4 h-4' />
                  </ActionIcon>
                </div>
                {!isProductInWishList && (
                  <Button
                    className=''
                    onClick={(e) =>
                      customer?.id
                        ? addCartItemToWishlistMutation.mutate({
                            lineItemId: lineItem?.id,
                            variantId: lineItem?.productVariant?.id,
                          })
                        : setCurrentView("sign-in-email")
                    }
                    variant='outline'
                    color='gray'
                    size='compact-xs'
                    radius='xl'
                  >
                    Move to loves
                  </Button>
                )}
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
                  updateCartItemQuantity(lineItem.id, newQuantity)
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
                onClick={(e) => {
                  removeCartItem(lineItem?.id)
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
      {/* <Radio.Group defaultValue='get-shipped'>
				<div className='p-4 md:flex flex-col hidden gap-2'>
					<Radio
						value='same-day'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Same-Day Delivery
										</p>
										<p className='text-xs inline group-hover:underline'>
											Select to see availability for
											<strong>your location</strong>
											<IoChevronDown className='inline ml-1' />
										</p>
										<p className='text-blue-500 text-xs'>Change Location</p>
									</button>
									<IconStandardCart size={24} color='#000000' />
								</div>
							</>
						}
					/>
					<Radio
						value='get-shipped'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Get it shipped
										</p>
									</button>
									<IconDelivery size={24} color='#000000' />
								</div>
							</>
						}
					/>
					<Radio
						disabled
						value='online-pickup'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Buy Online and Pick Up
										</p>
										<p className='text-xs inline group-hover:underline'>
											<strong className='text-red-500'>Out of Stock</strong> at
											stores near you <IoChevronDown className='inline ml-1' />
										</p>
										<p className='text-blue-500 text-xs'>Change Location</p>
									</button>
									<IconStore size={24} color='#000000' />
								</div>
							</>
						}
					/>
					<Radio
						disabled
						value='auto-replenish'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Auto-Replenish
										</p>
										<p className='text-xs inline group-hover:underline'>
											Please enroll from the product page.
										</p>
									</button>
									<IconReplenish size={24} color='#000000' />
								</div>
							</>
						}
					/>
				</div>
			</Radio.Group> */}
    </div>
  )
}

export default CartProduct

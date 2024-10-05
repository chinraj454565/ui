import { api } from "@/api"
import { IApiResponse } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import Rupee from "@/modules/common/components/rupee"
import ProductImage from "@/modules/product/components/product-image"
import { ICart, ILineItem } from "@/modules/types/cart"
import { IProductOptionValue, IProductVariant } from "@/modules/types/product"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { Anchor, Menu } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import Link from "next/link"
import type { FC } from "react"
import { toast } from "react-toastify"

interface CartItemProps {
  lineItem: ILineItem
}

const CartItem: FC<CartItemProps> = ({ lineItem }) => {
  const removeMutation = useRemoveFromWishList()
  const { addItemToCart } = useCartManager()
  const variant = lineItem?.productVariant
  const { cart, updateCartItemQuantity, removeCartItem } = useCartManager()
  const queryClient = useQueryClient()
  const { customer } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const { data: isProductInWishList } = useIsProductInWishList(
    lineItem.variantId
  )

  const renderOptionValues = (variant: IProductVariant | null) => {
    if (!variant) return null

    return variant?.optionValues?.map((optionValue: IProductOptionValue) => (
      <div key={optionValue.id} className=''>
        <p className='text-[10px] text-gray-500 font-medium'>
          {optionValue?.productOption?.title}:
          <span className=' text-gray-700'>{optionValue?.value}</span>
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
      queryClient.setQueryData(
        ["cart", customer?.id],
        (oldData: AxiosResponse<IApiResponse<ICart>> | undefined) => {
          return {
            ...oldData,
            data: {
              ...oldData?.data,
              data: response?.data?.data,
            },
          } as AxiosResponse<IApiResponse<ICart>>
        }
      )
    },
  })
  return (
    <Menu.Item className='group'>
      <div className='flex  w-full grid-cols-1 p-1'>
        <div className='pr-4 flex-1'>
          <div className='flex gap-1'>
            <div className='md:w-[50px] w-[50px] h-[50px] md:h-[50px]'>
              <ProductImage
                thumbnail={lineItem?.product?.productThumbnail!}
                images={lineItem?.product?.productImages!}
                currentVariant={variant}
                className='rounded-lg w-full h-full object-cover'
                width={100}
                height={100}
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
                  <strong className='text-xs leading-tight'>
                    {lineItem?.product?.title}
                  </strong>
                </Link>

                <div className='flex'>
                  {renderOptionValues(variant)}
                  {lineItem.quantity > 1 && (
                    <p className='text-[10px]'>&nbsp;(x {lineItem.quantity})</p>
                  )}
                </div>

                {!isProductInWishList && (
                  <Anchor
                    className=''
                    onClick={(e) =>
                      customer?.id
                        ? addCartItemToWishlistMutation.mutate({
                            lineItemId: lineItem?.id,
                            variantId: lineItem?.productVariant?.id,
                          })
                        : setCurrentView("sign-in-email")
                    }
                    size='xs'
                  >
                    Move to loves
                  </Anchor>
                )}
                {/* <p className='mt-3 '>
                  <strong>₹{variant?.currentPrice}</strong>
                </p> */}
              </div>
            </div>
          </div>
        </div>
        <div className='min-w-[100px] justify-self-end flex justify-center items-end flex-col'>
          <p>
            <Rupee value={variant?.currentPrice} />
          </p>
          <Anchor
            size='xs'
            className='invisible group-hover:visible'
            onClick={() => removeCartItem(lineItem.id)}
          >
            Remove
          </Anchor>
        </div>
      </div>
    </Menu.Item>
  )
}

export default CartItem

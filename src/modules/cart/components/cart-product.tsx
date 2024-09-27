import { api } from "@/api"
import { IApiResponse } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import OImage from "@/modules/common/components/o-image"
import { ICart, ILineItem } from "@/modules/types/cart"
import { ActionIcon, Button } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import Link from "next/link"
import type { FC } from "react"
import { IoTrashOutline } from "react-icons/io5"
import { toast } from "react-toastify"
import { useCartManager } from "../queries/use-cart-manager"
import { calculateFinalPrice } from "../utils"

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

  const addCartItemToWishlistMutation = useMutation({
    mutationFn: (data: { lineItemId: string; productId: string }) => {
      return api.cart.addItemToWishlist({
        id: cart?.id as string,
        lineItemId: data.lineItemId,
        productId: data.productId,
      })
    },
    onSuccess: (response) => {
      toast.success("Item added to wishlist successfully")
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

  console.log("carttt in product", cart)
  console.log("lineItem", lineItem)

  return (
    <div className='grid md:grid-cols-[1fr_300px] w-full grid-cols-1 p-3'>
      <div className='pr-4 space-y-3'>
        <div className='flex gap-2'>
          <div className='md:w-[190px] w-[74px] h-[74px] md:h-[190px]'>
            {/* <Image
							className='w-full h-full object-cover'
							src={variant?.productThumbnail?.url ?? ''}
							alt='Product Image'
							width={100}
							height={100}
						/> */}

            <OImage
              className='rounded-lg w-full h-full object-cover'
              // TODO: add image url when product variant image func done
              src={variant?.productThumbnail?.url || "/no-image.jpg"}
              width={300}
              height={300}
              alt={variant?.title}
              quality={100}
            />
          </div>
          <div className='flex flex-col justify-between flex-1'>
            <div>
              <Link href='/product/1' className='text-sm'>
                <strong className='text-xs md:text-sm'>{variant?.title}</strong>
                <h3 className='text-xs md:text-sm font-medium text-gray-700'>
                  {lineItem?.description}
                </h3>
              </Link>
              {variant?.weight && (
                <p className='text-gray-400 text-xs'>
                  SIZE {variant?.weight ? `${variant.weight} oz` : "N/A"}
                </p>
              )}
              <p className='text-xs'>Color: Taming Wind</p>

              <p className='mt-3 '>
                <strong>{calculateFinalPrice(variant?.price)}</strong>
              </p>
            </div>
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
                  {Array.from({ length: 10 }, (_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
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
              <Button
                className=''
                onClick={(e) =>
                  customer?.id
                    ? addCartItemToWishlistMutation.mutate({
                        lineItemId: lineItem?.id,
                        productId: lineItem?.productVariant?.productId,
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
            </div>
          </div>
        </div>
        <div className=' mt-auto flex lg:hidden justify-between items-center'>
          <div className='items-center flex gap-2'>
            <select className='text-xs border w-[40px] py-1 px-2 rounded-full'>
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <ActionIcon variant='outline' color='gray' size='sm' radius='xl'>
              <IoTrashOutline className=' w-4 h-4' />
            </ActionIcon>
          </div>
          <div className='gap-3 flex'>
            <Button
              className=''
              variant='outline'
              color='gray'
              size='compact-xs'
              radius='xl'
            >
              Move to loves
            </Button>
            <Button
              className=''
              variant='outline'
              color='gray'
              size='compact-xs'
              radius='xl'
            >
              Get it Sooner
            </Button>
          </div>
        </div>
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

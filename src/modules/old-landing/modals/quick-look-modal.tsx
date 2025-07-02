import { useSession } from "@/modules/auth/queries/use-session"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import Rupee from "@/modules/common/components/rupee"
import ProductDetailWishlist from "@/modules/product/components/product-detail-wishlist"
import ProductImage from "@/modules/product/components/product-image"
import { renderOptionValues } from "@/modules/product/lib/render-option-value"
import { IProduct, IProductVariant } from "@/modules/types/product"
import {
  Anchor,
  Button,
  CloseButton,
  Divider,
  NativeSelect,
  Rating,
} from "@mantine/core"
import Link from "next/link"
import { useState, type FC } from "react"
import { FaCheck } from "react-icons/fa6"
import { IoChevronDown, IoHeart } from "react-icons/io5"

interface ModalsQuickLookModalProps {
  product: IProduct
  open: boolean
  onClose: () => void
}

const ModalsQuickLookModal: FC<ModalsQuickLookModalProps> = ({
  product,
  open,
  onClose,
}) => {
  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0])
  const [quantity, setQuantity] = useState("1")

  const { customer } = useSession()

  const { addItemToCart } = useCartManager()

  const handleAddToBasket = () => {
    addItemToCart(
      customer?.id
        ? (selectedVariant?.id as unknown as string)
        : {
            selectedVariant: selectedVariant as unknown as IProductVariant & {
              price: number
            },
            product: product as IProduct,
          },
      product?.id ?? "",
      parseInt(quantity)
    )
  }
  const [wishlistCount, setWishlistCount] = useState<number>(0)
  return (
    <ResponsiveModal
      size='65rem'
      centered
      withCloseButton={false}
      opened={open}
      onClose={onClose}
    >
      <div className='relative'>
        <div className='flex gap-2'>
          <div className='h-[300px] w-[300px]'>
            <ProductImage
              currentVariant={selectedVariant}
              product={product}
              width={300}
              height={300}
              className='object-cover w-full h-full'
            />
          </div>
          <div className='flex-1 flex flex-col justify-between'>
            <div className='space-y-5'>
              <h1 className='text-sm font-bold'>{product.title}</h1>
              {renderOptionValues(selectedVariant)}

              <p>{product.subtitle}</p>

              <p className='flex justify-end'>
                <Anchor
                  className='text-sm underline'
                  component={Link}
                  href={`/product/${product.handle}`}
                >
                  View Details
                </Anchor>
              </p>

              <div className='mt-4 flex gap-2'>
                {product?.variants?.map((variant) => (
                  <div
                    key={variant?.id}
                    className='relative cursor-pointer'
                    onClick={() => setSelectedVariant(variant)}
                    onMouseEnter={() => setSelectedVariant(variant)}
                    onMouseLeave={() =>
                      setSelectedVariant(product?.variants[0])
                    }
                  >
                    <div
                      className={` rounded border-2 divide-y ${
                        selectedVariant?.id === variant?.id
                          ? "border-primary"
                          : "border-gray-200"
                      }`}
                    >
                      {variant?.optionValues?.map((optionValue) => (
                        <div key={optionValue.id} className='py-1 px-1'>
                          <p className='text-sm text-gray-500  capitalize'>
                            {optionValue.productOption.title}
                          </p>
                          <p className='text-sm text-gray-500 capitalize'>
                            {optionValue.value}
                          </p>
                        </div>
                      ))}
                    </div>
                    {selectedVariant?.id === variant?.id && (
                      <div className='absolute top-0 right-0 bg-primary text-white rounded-full p-1'>
                        <FaCheck size={8} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className='flex gap-2'>
          <div className='w-[300px]'>
            <div className='flex items-center justify-center mx-auto max-w-[200px] mt-2'>
              <div className='flex flex-col items-center flex-wrap justify-center'>
                <div className='flex items-center'>
                  <Rating
                    value={product?.averageRating || 0}
                    readOnly
                    size='sm'
                  />
                  <span className='ml-2 whitespace-nowrap text-sm text-gray-600'>
                    {product?.reviews?.length} reviews
                  </span>
                </div>

                <div className='flex items-center'>
                  <IoHeart className='w-4 h-4 text-gray-600' />
                  <span className='ml-1 text-sm whitespace-nowrap text-gray-600'>
                    {Intl.NumberFormat("en-US", {
                      notation: "compact",
                    }).format(product?._count.lists || 0)}{" "}
                    loves
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className='flex-1 flex justify-between items-center'>
            <div className='flex justify-between items-center'>
              <Rupee value={selectedVariant?.currentPrice} />
            </div>
            <div className='flex items-center justify-between'>
              <div className='flex flex-1'>
                <NativeSelect
                  classNames={{
                    wrapper: "h-full",
                    input:
                      "h-full bg-[#AE235B] hover:bg-[#77183E] rounded-none rounded-l-full w-[60px] pl-[15px] text-white text-sm",
                  }}
                  rightSection={
                    <IoChevronDown className='w-5 text-white h-3' />
                  }
                  variant='unstyled'
                  value={quantity}
                  onChange={(event) => setQuantity(event.currentTarget.value)}
                  data={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
                />
                <Divider orientation='vertical' />
                <Button
                  variant='filled'
                  radius={0}
                  size=''
                  classNames={{
                    inner: "justify-start",
                  }}
                  // loading={addToCartMutation.isLoading}
                  onClick={handleAddToBasket}
                  className='w-full rounded-r-full text-left  uppercase tracking-wide font-normal text-sm'
                  color='primary'
                >
                  Add to Basket
                </Button>
              </div>
              <ProductDetailWishlist
                variantId={selectedVariant?.id as string}
                wishlistCount={wishlistCount}
                setWishlistCount={setWishlistCount}
              />
            </div>
          </div>
        </div>
        <CloseButton
          variant='subtle'
          onClick={onClose}
          className='absolute top-0 right-0'
        ></CloseButton>
      </div>
    </ResponsiveModal>
  )
}

export default ModalsQuickLookModal

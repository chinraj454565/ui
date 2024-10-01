"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import OImage from "@/modules/common/components/o-image"
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating"
import {
  IProduct,
  IProductOptionValue,
  IProductVariant,
} from "@/modules/types/product"
import {
  ActionIcon,
  Button,
  Divider,
  NativeSelect,
  Rating,
} from "@mantine/core"

import { useEffect, useState, type FC } from "react"
import { CiHeart } from "react-icons/ci"
import { FaCheck } from "react-icons/fa6"
import { IoChevronDown } from "react-icons/io5"
import { useCartManager } from "../../cart/queries/use-cart-manager"
import { useProduct } from "../provider/product-provider"
import Amount from "./amount"

interface ProductDetailProps {}

const ProductDetail: FC<ProductDetailProps> = () => {
  const { product } = useProduct()
  const { customer } = useSession()
  const [quantity, setQuantity] = useState("1")
  const { addItemToCart } = useCartManager()
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({})

  const { averageRating: averageRatingData, isLoading } = useAverageRating(
    product?.id as string
  )

  const { currentVariant, setCurrentVariant } = useProduct()
  const [hoverVariant, setHoverVariant] = useState<IProductVariant | null>(null)

  const renderOptionValues = (variant: IProductVariant | null) => {
    if (!variant) return null

    return variant?.optionValues?.map((optionValue: IProductOptionValue) => (
      <div key={optionValue.id} className='mb-2'>
        <p className='text-sm text-gray-500 font-medium'>
          {optionValue.productOption.title}:
          <span className='ml-2 text-gray-700'>{optionValue.value}</span>
        </p>
      </div>
    ))
  }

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
  }, [currentVariant, product])

  console.log("product", product)
  console.log("currentVariant", currentVariant)

  const handleAddToBasket = () => {
    addItemToCart(
      customer?.id
        ? (currentVariant?.id as unknown as string)
        : {
            selectedVariant: currentVariant as unknown as IProductVariant,
            product: product as IProduct,
          },
      product?.id ?? "",
      parseInt(quantity)
    )
  }

  return (
    <div className='flex gap-2 px-1 flex-col h-full justify-between'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-bold'>{product?.title}</h1>
        <div className='flex items-center gap-2'>
          <Rating value={averageRatingData?.averageRating || 0} readOnly />
          <p className='text-sm text-gray-500'>
            {averageRatingData?.averageRating || 0}/5.0
          </p>
          <p className='text-sm text-gray-500'>
            ({averageRatingData?.totalReviews || 0} ratings)
          </p>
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
        <div className='flex gap-2'>
          {renderOptionValues(hoverVariant || currentVariant)}
        </div>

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

      <div className='mt-4 flex gap-2'>
        {product?.variants?.map((variant) => (
          <div
            key={variant?.id}
            className='relative cursor-pointer'
            onMouseEnter={() => setHoverVariant(variant)}
            onMouseLeave={() => setHoverVariant(null)}
            onClick={() => setCurrentVariant(variant)}
          >
            <div
              className={`w-12 h-12 rounded border-2 ${
                currentVariant?.id === variant?.id
                  ? "border-primary"
                  : "border-gray-200"
              }`}
            >
              <OImage
                width={100}
                src={product?.productThumbnail?.url || "/no-image.jpg"}
                height={100}
                className='rounded-lg w-full h-full object-cover'
                alt={variant?.title}
                quality={100}
              />
            </div>
            {currentVariant?.id === variant?.id && (
              <div className='absolute top-0 right-0 bg-primary text-white rounded-full p-1'>
                <FaCheck size={8} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className='md:flex items-center justify-between hidden'>
        <div className='flex flex-1 max-w-md'>
          <NativeSelect
            classNames={{
              wrapper: "h-full",
              input:
                "h-full bg-[#AE235B] hover:bg-[#77183E] rounded-none rounded-l-full w-[60px] pl-[15px] text-white",
            }}
            rightSection={<IoChevronDown className='w-5 text-white h-5' />}
            variant='unstyled'
            value={quantity}
            onChange={(event) => setQuantity(event.currentTarget.value)}
            data={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
          />
          <Divider orientation='vertical' />
          <Button
            variant='filled'
            radius={0}
            size='lg'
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
        <ActionIcon variant='subtle' size='lg' color='primary'>
          <CiHeart className='w-7 h-7' />
        </ActionIcon>
      </div>

      <div className='bottom-[64px] md:hidden shadow-[0_0px_20px_0px_rgba(0,0,0,0.5)] bg-white z-[10] py-2 fixed left-0 w-full px-10'>
        <div className='flex'>
          <NativeSelect
            classNames={{
              wrapper: "h-full",
              input:
                "h-full bg-[#AE235B] hover:bg-[#77183E] rounded-none rounded-l-full w-[60px] pl-[15px] text-white",
            }}
            rightSection={<IoChevronDown className='w-5 text-white h-5' />}
            variant='unstyled'
            value={quantity}
            onChange={(event) => setQuantity(event.currentTarget.value)}
            data={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
          />
          <Divider orientation='vertical' />
          <Button
            variant='filled'
            radius={0}
            size='md'
            classNames={{
              inner: "justify-start",
            }}
            onClick={handleAddToBasket}
            className='w-full rounded-r-full text-left  uppercase tracking-wide font-normal text-sm'
            color='primary'
          >
            Add to Basket
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

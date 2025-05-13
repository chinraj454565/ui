import ProductImage from "@/modules/product/components/product-image"
import { IProduct } from "@/modules/types/product"
import { Text } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import Link from "next/link"
import type { FC } from "react"
import ModalsQuickLookModal from "../modals/quick-look-modal"

interface ProductCardProps {
  product: IProduct
  number?: number
  label?: string
}

const ProductCard: FC<ProductCardProps> = ({ product, number, label }) => {
  const [quickLookOpen, { open, close }] = useDisclosure(false)

  const handleQuickLook = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    open()
  }

  return (
    <div className='h-full flex group flex-col overflow-hidden relative shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl rounded-sm'>
      <Link
        prefetch
        href={`/product/${product.handle}/`}
        target='_blank'
        className='h-[222px] w-full relative'
      >
        <ProductImage
          product={product}
          alt={product?.title as string}
          quality={100}
          className='w-full rounded-sm object-cover h-full'
          width={150}
          height={300}
        />
      </Link>
      {/* <Button
        onClick={handleQuickLook}
        variant='filled'
        color='primary'
        size='compact-xs'
        className='absolute top-[205px] left-2 right-2 w-[calc(100%-1rem)] opacity-0 group-hover:opacity-100 transition-opacity duration-300'
      >
        Quick Look
      </Button> */}
      {product?.createdAt &&
        new Date(product.createdAt).getTime() >
          new Date().getTime() - 7 * 24 * 60 * 60 * 1000 && (
          <div className='absolute top-2 bg-primary uppercase text-white text-[10px] px-2 rounded'>
            New
          </div>
        )}
      {number && (
        <div
          className='absolute top-0 right-0 w-0 h-0
                        border-t-[60px] border-l-[60px]
                        border-t-primary border-l-transparent'
        >
          <span
            className='absolute top-[-51px] right-[5px]
                           text-white  font-bold'
          >
            #{number}
          </span>
        </div>
      )}
      <Link
        href={`/product/${product.handle}/`}
        target='_blank'
        className='flex flex-col p-3 gap-1'
      >
        <Text lineClamp={3} className='text-sm font-bold'>
          {product?.title}
        </Text>
        <p className='text-sm text-gray-500'>{product?.subtitle}</p>
        <p className='text-sm font-bold justify-self-end mt-auto'>
          {product?.priceStart && product?.priceEnd
            ? `Rs. ${product.priceStart} - Rs. ${product.priceEnd}`
            : product?.priceStart
            ? `Rs. ${product.priceStart}`
            : "Price not set"}
        </p>
      </Link>

      <ModalsQuickLookModal
        product={product}
        open={quickLookOpen}
        onClose={close}
      />
    </div>
  )
}

export default ProductCard

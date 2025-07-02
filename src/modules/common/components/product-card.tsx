import { IProduct } from "@/modules/types/product"

interface ProductCardProps {
  product: IProduct
}

const ProductCard = ({ product }: ProductCardProps) => {
  return <div className='w-[240px]'>ProductCard</div>
}

export default ProductCard

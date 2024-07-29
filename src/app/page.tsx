import ChooseProduct from "@/components/sections/choose-product"
import NewArrivals from "@/components/sections/new-arrivals"
import ProductsCarousel from "@/components/sections/products-carousel"

export default function Home() {
  return (
    <div>
      <ProductsCarousel />
      <ChooseProduct />
      <NewArrivals />
    </div>
  )
}

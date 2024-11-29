import { Anchor } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import BrandCard from "../components/brand-card"

interface BrandsProps {}

const brands = [
  {
    image: "/brands/axis-y.jpg",
    title: "Axis-Y",
    description:
      "Korean beauty brand known for hydrating skincare and lip treatments",
    link: "/brands/axis-y",
    cta: "Shop Axis-Y",
    className: "bg-[#015D2C] text-white",
  },
  {
    image: "/brands/cosrx.jpg",
    title: "Cosrx",
    description:
      "Discover the power of snail mucin and other innovative Korean skincare ingredients",
    link: "/brands/cosrx",
    cta: "Shop Cosrx",
    className: "bg-[#F4D38F]",
  },
  {
    image: "/brands/dear-klairs.jpg",
    title: "Dear Klairs",
    description:
      "A brand that offers a range of skincare products that are designed to be gentle and effective",
    link: "/brands/dear-klairs",
    cta: "Shop Dear Klairs",
    className: "bg-black text-white",
  },
]

const Brands: FC<BrandsProps> = () => {
  return (
    <div className='container'>
      <div className='justify-between flex mb-3 items-center'>
        <h2 className='ml-2 text-xl font-bold '>Featured Brands</h2>
        <Anchor
          component={Link}
          href='/brands'
          className='text-blue-500'
          size='xs'
        >
          Show all
        </Anchor>
      </div>
      <div className='grid  md:grid-cols-3 gap-5'>
        {brands.map((brand) => (
          <BrandCard key={brand.title} {...brand} />
        ))}
      </div>
    </div>
  )
}

export default Brands

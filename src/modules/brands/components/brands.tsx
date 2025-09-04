"use client"
import OImage from "@/modules/common/components/o-image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FC } from "react"
import { useBrands } from "../queries/use-brands"
import SectionHeading from "@/modules/landing/components/section-heading"

interface BrandsProps {}

const Brands: FC<BrandsProps> = () => {
  const { data: brands, isLoading } = useBrands({
    limit: 100,
    page: 1,
  })
  const router = useRouter()

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="container">
      <SectionHeading title='Top Customer Reviews' className="px-4"/>

    <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4 p-4'>
      
      {brands?.map((brand) => (
        <Link
          href={`/brands/${brand?.handle}`}
          key={brand.id}
          className='w-[120px] sm:w-[190px] sm:h-[220px] h-[150px] flex flex-col items-center bg-white shadow border rounded-md overflow-hidden'
        >
          <OImage
            width={180}
            height={120}
            notCld={!brand.image}
            src={brand?.image ?? "/no-image.jpg"}
            alt={`${brand?.title} logo`}
            className='w-[120px] sm:w-[190px] sm:h-[180px] h-[115px] !rounded-b-none object-cover'
          />
          <div className='p-2 text-center flex-1 flex items-center justify-center'>
            <p className='text-xs sm:text-sm font-medium align-middle'>{brand?.title}</p>
          </div>
        </Link>
      ))}
    </div>
    </div>

  )
}

export default Brands

"use client"
import OImage from "@/modules/common/components/o-image"
import { useRouter } from "next/navigation"
import type { FC } from "react"
import { useBrands } from "../queries/use-brands"

interface BrandsTemplateProps {}

const BrandsTemplate: FC<BrandsTemplateProps> = () => {
  const { data: brands, isLoading } = useBrands({
    limit: 100,
    page: 1,
  })
  const router = useRouter()

  if (isLoading) return <div>Loading...</div>

  return (
    <div className='container'>
      <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4 p-4'>
        {brands?.map((brand) => (
          <div
            key={brand.id}
            className='flex flex-col pt-5 items-center bg-white shadow border rounded-sm overflow-hidden'
            onClick={(e) => router.push(`/brands/${brand?.handle}`)}
          >
            <OImage
              width={200}
              height={200}
              src={brand?.image?.url || ""}
              alt={`${brand?.title} logo`}
              className='w-full h-32 object-contain'
            />
            <div className='p-2 text-center'>
              <p className='text-sm font-medium'>{brand?.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BrandsTemplate

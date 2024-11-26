import OImage from "@/modules/common/components/o-image"
import { Accordion } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { useProductBrand } from "../queries/use-product-brand"

interface AboutBrandProps {
  handle: string
}

const AboutBrand: FC<AboutBrandProps> = ({ handle }) => {
  const { data: brandRes } = useProductBrand(handle)
  const brand = brandRes?.data
  return (
    <Accordion>
      <Accordion.Item value='brand'>
        <Accordion.Control
          classNames={{
            control: "px-0",
          }}
        >
          <p className='text-lg font-bold'>About the Brand</p>
        </Accordion.Control>
        <Accordion.Panel
          classNames={{
            content: "!p-0",
          }}
        >
          <div className='grid lg:grid-cols-2'>
            <div className='flex flex-col gap-2'>
              <div className='max-w-[200px] max-h-[200px]'>
                {brand?.data?.image && (
                  <OImage
                    src={brand?.data?.image}
                    alt={brand?.data?.title}
                    width={200}
                    height={200}
                  />
                )}
              </div>
              <p className='text-lg font-bold'>{brand?.data?.title}</p>
              <p className='text-sm text-gray-500'>
                {brand?.data?.description}
              </p>
              <Link
                href={`/brands/${brand?.data?.handle}`}
                className='text-sm text-primary font-medium hover:underline'
              >
                View more from {brand?.data?.title}
              </Link>
            </div>
          </div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  )
}

export default AboutBrand

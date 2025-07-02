import { Anchor, Badge, Button } from "@mantine/core"
import Image from "next/image"
import type { FC, ReactNode } from "react"

interface OfferCardProps {
  image: string
  title: string
  subtitle: string
  content: ReactNode
  link: string
  detailsLink: string
  label?: string
}

const OfferCard: FC<OfferCardProps> = ({
  image,
  title,
  subtitle,
  label,
  content,
  link,
  detailsLink,
}) => {
  return (
    <div className='flex flex-col h-80  overflow-hidden relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-5 mx-2 rounded-md'>
      {label && (
        <Badge
          className='absolute top-1 text-xs left-1 bg-red-500 text-white uppercase'
          size='xs'
        >
          {label}
        </Badge>
      )}
      <Image
        src={image}
        alt={title}
        className='w-full h-40 object-full'
        width={150}
        height={150}
      />
      <div className='p-3'>
        <h3 className='text-sm font-bold'>{title}</h3>
        <p className='text-xs text-gray-500'>{subtitle}</p>
        <p className='text-xs text-gray-500'>{content}</p>
      </div>

      <div className='justify-self-end items-center flex justify-between p-3 pt-0 mt-auto'>
        <Button size='xs' radius='xl' variant='outline' color='primary'>
          Shop Now
        </Button>
        <Anchor size='xs' underline='hover'>
          Details
        </Anchor>
      </div>
    </div>
  )
}

export default OfferCard

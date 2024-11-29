import { Box, Button } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { HiArrowRight } from "react-icons/hi2"

interface BlogCardProps {
  image: string
  title: string
  link: string
}

const BlogCard: FC<BlogCardProps> = ({ image, title, link }) => {
  return (
    <Box
      component={Link}
      href={link}
      target='_blank'
      className='flex flex-col h-72  overflow-hidden relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-5 mx-2 rounded-md'
    >
      <Image
        src={image}
        alt={title}
        className='w-full h-40 object-full'
        width={150}
        height={150}
      />
      <div className='p-3'>
        <h3 className='text-sm font-bold'>{title}</h3>
      </div>

      <div className='justify-self-end items-center flex justify-between p-3 pt-0 mt-auto'>
        <Button
          size='xs'
          radius='xl'
          variant='outline'
          color='primary'
          rightSection={<HiArrowRight />}
        >
          Read on our blog
        </Button>
      </div>
    </Box>
  )
}

export default BlogCard

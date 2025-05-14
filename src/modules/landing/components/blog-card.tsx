"use client"
import { WordpressPost } from "@/modules/types/posts"
import { Box, Button } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { HiArrowRight } from "react-icons/hi2"
interface BlogCardProps {
  post: WordpressPost
}

const BlogCard: FC<BlogCardProps> = ({ post }) => {
  const publishedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  return (
    <Box
      component={Link}
      href={post.link}
      target='_blank'
      className='flex flex-col h-[500px]  overflow-hidden relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-5 mx-2 rounded-md'
    >
      <Image
        unoptimized
        src={
          post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes
            ?.medium.source_url || ""
        }
        alt={post.title.rendered}
        className='w-full h-48 object-cover object-center'
        width={150}
        height={200}
        style={{ objectFit: "fill" }}
      />
      <div className='p-3'>
        <h3 className='text-sm font-bold'>{post.title.rendered}</h3>
        <p className='text-[11px] text-gray-400 mt-2'>{publishedDate}</p>
      </div>

      <div className='p-3'>
        <p className='text-xs text-gray-500 line-clamp-[10]'>
          {post.content.rendered.replace(/<[^>]+>/g, "")}
        </p>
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

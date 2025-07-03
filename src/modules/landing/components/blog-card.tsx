"use client"
import { WordpressPost } from "@/modules/types/posts"
import { Button } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { useMemo, type FC } from "react"
import { HiArrowRight } from "react-icons/hi2"
import { ImPriceTag } from "react-icons/im"
import { LuTag } from "react-icons/lu"

interface BlogCardProps {
  post: WordpressPost
}

const BlogCard: FC<BlogCardProps> = ({ post }) => {
  const publishedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  // Calculate estimated read time based on content length
  const { readTime, wordCount } = useMemo(() => {
    const count = post.content.rendered
      .replace(/<[^>]+>/g, "")
      .split(" ").length
    return {
      wordCount: count,
      readTime: Math.max(1, Math.ceil(count / 200)), // Assuming 200 words per minute
    }
  }, [post.content.rendered])

  // Extract tags from categories (simplified approach)
  const tags = useMemo(
    () =>
      post._embedded?.["wp:term"]?.[0]
        ?.filter((tag) => !tag.name.toLowerCase().includes("beauty barn"))
        .slice(0, 7) || [], // Show max 2 tags
    [post._embedded]
  )

  return (
    <div className='w-[343px] h-full flex flex-col bg-white rounded-lg overflow-hidden p-2  hover:shadow-md transition-shadow duration-200'>
      {/* Full width square aspect ratio image */}
      <div className='relative w-full aspect-square overflow-hidden'>
        <Image
          unoptimized
          src={
            post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes
              ?.large?.source_url ||
            post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
            "/images/placeholder.jpg"
          }
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.jpg"
          }}
          alt={post.title.rendered}
          width={343}
          height={343}
          quality={100}
          className='object-cover rounded-lg w-full h-full'
        />
      </div>

      {/* Content section */}
      <div className='mt-4 space-y-3'>
        {/* Title with 2 line height and line clamp */}
        <h3
          className='font-semibold text-gray-900 leading-tight'
          style={{
            height: "2lh",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {post.title.rendered}
        </h3>

        {/* Date and read time */}
        <div className='flex items-center gap-2 text-sm text-gray-500'>
          <span>{publishedDate}</span>
          <span>•</span>
          <span>{readTime} min read</span>
        </div>

        {/* Tags with icon */}
        <div className='flex items-center gap-2 h-[2lh]'>
          {tags.length > 0 && (
            <>
              <ImPriceTag className='w-4 h-4 text-primary' />
              <div className='flex flex-1 gap-2 text-sm'>
                {tags.map((tag) => tag.name).join(", ")}
              </div>
            </>
          )}
        </div>
      </div>
      {/* Read more button */}
      <div className='mt-2'>
        <Button
          component={Link}
          href={post.link}
          aria-label={`Read more about ${post.title.rendered} blog post`}
          target='_blank'
          variant='outline'
          size='md'
          className=' mt-auto'
        >
          Read More
        </Button>
      </div>
    </div>
  )
}

export default BlogCard

"use client"
import { WordpressPost } from "@/modules/types/posts"
import { Anchor } from "@mantine/core"
import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import BlogCard from "../components/blog-card"
import SectionHeading from "../components/section-heading"

interface BlogsSectionProps {
  posts: WordpressPost[]
}

const BlogsSection: FC<BlogsSectionProps> = ({ posts }) => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)

  // Don't render the section if there are no posts
  if (!posts || posts.length === 0) {
    return null
  }

  return (
    <div className='container pt-8'>
      <div className='mb-2'>
        <div className='flex justify-between items-center'>
          <SectionHeading title='Learn more about your skin' />
        </div>
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[343px] mt-4 mb-4" }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          spaceBetween: 10,
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper)
          },
        }}
      >
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </CustomSwiper>
    </div>
  )
}

export default BlogsSection

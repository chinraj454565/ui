"use client"
import { WordpressPost } from "@/modules/types/posts"
import { Anchor } from "@mantine/core"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import BlogCard from "../components/blog-card"

interface BlogsProps {
  posts: WordpressPost[]
}

// const blogs = [
//   {
//     title: "Top 5 Must-have Korean Skincare Products Available In India",
//     image: "/blogs/one.jpeg",
//     link: "https://blog.beautybarn.in/top-3-must-have-korean-skincare-products-available-in-india",
//   },
//   {
//     title: "10 Best Korean Skincare Beginners Products That You Must Try",
//     image: "/blogs/two.jpeg",
//     link: "https://blog.beautybarn.in/10-best-korean-skincare-brightening-products-that-truly-deliver",
//   },
//   {
//     title: "Axis-Y Cool-Nice Shot Lime Quiz Set Review",
//     image: "/blogs/three.jpeg",
//     link: "https://blog.beautybarn.in/axis-y-mask-now-glow-later-duo-set-review",
//   },
//   {
//     title: "Does the Muggle Pop-Up Fix Foam Base Line Really Work?",
//     image: "/blogs/four.jpeg",
//     link: "https://blog.beautybarn.in/does-the-hugely-popular-im-from-rice-line-really-work",
//   },
//   {
//     title: "2024 K-Beauty Bestsellers",
//     image: "/blogs/five.png",
//     link: "https://blog.beautybarn.in/2024-k-beauty-bestsellers",
//   },
//   {
//     title: "6 Best Tried & Tested K-Beauty Brightening Serums",
//     image: "/blogs/six.jpg",
//     link: "https://blog.beautybarn.in/6-best-tried-tested-k-beauty-brightening-serums",
//   },
// ]

const Blogs: FC<BlogsProps> = ({ posts }) => {
  // Don't render the section if there are no posts
  if (!posts || posts.length === 0) {
    return null
  }

  return (
    <div className='container'>
      <div>
        <div className='flex justify-between items-center'>
          <h2 className=' text-xl font-bold my-3'>From our Blog</h2>
          <Anchor
            target='_blank'
            href='https://blog.beautybarn.in'
            className='text-blue-500 font-bold'
            size='sm'
          >
            Visit our blog
          </Anchor>
        </div>

        <p className='text-sm text-gray-500'>
          All things Skincare – Everything you need to know about K-Beauty!
        </p>
      </div>

      <Swiper
        breakpoints={{
          480: {
            slidesPerView: 2,
          },
          680: {
            slidesPerView: 3.5,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
        slidesPerView={2}
        modules={[Navigation]}
        navigation
      >
        {posts.map((post) => (
          <SwiperSlide className='h-full' key={post.title.rendered}>
            <BlogCard post={post} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Blogs

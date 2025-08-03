import type { FC } from "react"

const CategoryIntro: FC = () => {
  return (
    <section className='py-6 bg-white'>
      <div className='container  px-4 '>
        <h2 className='text-xl md:text-2xl font-semibold '>
          All Things Skincare Store
        </h2>
        <p className='mt-2 text-sm md:text-base '>
          From gentle cleansers to glow serums — find the essentials your skin
          actually needs
        </p>
      </div>
    </section>
  )
}

export default CategoryIntro

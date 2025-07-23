import type { FC } from "react"

const BrandIntro: FC = () => {
  return (
    <section className='py-6 bg-white'>
      <div className='container  px-4 '>
        <h2 className='text-xl md:text-2xl font-semibold '>
          Shop Korea’s Best Skincare Brands
        </h2>
        <p className='mt-2 text-sm md:text-base '>
          From cult–favorite brands to expert–curated picks—only the best brands
          made it here.
        </p>
      </div>
    </section>
  )
}

export default BrandIntro

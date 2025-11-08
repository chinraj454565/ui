import type { FC } from "react"

const WhatsNewIntro: FC = () => {
  return (
    <section className='py-6 bg-white'>
      <div className='container  px-4 '>
        <h2 className='text-xl md:text-2xl font-semibold '>
          What’s New
        </h2>
        <p className='mt-2 text-sm md:text-base '>
          Fresh drops, trending picks & latest beauty finds — explore what’s just landed!
        </p>
      </div>
    </section>
  )
}

export default WhatsNewIntro

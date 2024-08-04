import type { FC } from "react"
import MarketingCard from "../components/marketing-card"

interface MarketingOneProps {}

const MarketingOne: FC<MarketingOneProps> = () => {
  return (
    <div className='container'>
      <div className='grid  md:grid-cols-3 gap-5'>
        <MarketingCard
          className='bg-black text-white'
          image='/marketing.webp'
          title='Beauty Barn is Coming to Atlanta'
          description='
          The brand experiences, legendary gift bags, master classes, and more are back 9/27-9/28.'
          link='/shop'
        />
        <MarketingCard
          className='bg-rose-300 text-black'
          image='/marketing.webp'
          title='Beauty Barn is Coming to Atlanta'
          description='
          The brand experiences, legendary gift bags, master classes, and more are back 9/27-9/28.'
          link='/shop'
        />
        <MarketingCard
          className='bg-purple-300 text-black'
          image='/marketing.webp'
          title='Beauty Barn is Coming to Atlanta'
          description='
          The brand experiences, legendary gift bags, master classes, and more are back 9/27-9/28.'
          link='/shop'
        />
      </div>
    </div>
  )
}

export default MarketingOne

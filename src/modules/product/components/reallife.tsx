import type { FC } from "react"

interface ReallifeProps {}

const Reallife: FC<ReallifeProps> = () => {
  return (
    <div>
      <div className='space-y-2 '>
        <h2 className='text-xl font-bold'>See it in Real Life</h2>
        <p className='text-sm'>
          Mention @beautybarn for a chance to be featured or upload to Gallery.
        </p>
        <p className='text-blue-500 text-sm'>+ Add your photo</p>
      </div>
    </div>
  )
}

export default Reallife

import type { FC } from "react"

interface NotFoundProps {}

const NotFound: FC<NotFoundProps> = ({}) => {
  return (
    <div>
      <div className='container py-10'>
        <h1 className='text-2xl font-semibold'>
          Sorry, this product is not available.
        </h1>
      </div>
    </div>
  )
}

export default NotFound

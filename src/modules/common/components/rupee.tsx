import type { FC } from "react"

interface RupeeProps {
  value?: number
}

const Rupee: FC<RupeeProps> = ({ value }) => {
  return <span className='text-sm font-bold'>₹ &nbsp;{value}</span>
}
export default Rupee

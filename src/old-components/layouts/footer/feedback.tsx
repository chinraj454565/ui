import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"

interface FeedbackProps {}

const Feedback: FC<FeedbackProps> = () => {
  return (
    <div className='bg-gray-200 text-center font-bold h-10 items-center flex justify-center text-sm'>
      Website Feedback? Let us know <FaCaretRight />
    </div>
  )
}

export default Feedback

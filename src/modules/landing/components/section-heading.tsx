import { FC } from "react"

interface SectionHeadingProps {
  title: string
}

const SectionHeading: FC<SectionHeadingProps> = ({ title }) => {
  return <h2 className='text:xl md:text-2xl  font-semibold'>{title}</h2>
}

export default SectionHeading

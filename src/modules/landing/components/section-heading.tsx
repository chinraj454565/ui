import { FC } from "react"

interface SectionHeadingProps {
  title: string
  className?: string
}

const SectionHeading: FC<SectionHeadingProps> = ({ title, className }) => {
  return <h2 className={`text:xl md:text-2xl  font-semibold ${className}`}>{title}</h2>
}

export default SectionHeading

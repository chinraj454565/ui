import { cn } from "@/libs/cn"
import { FC } from "react"

interface BadgeCustomProps {
  label: string
  isActive?: boolean
  onClick?: () => void
}

const BadgeCustom: FC<BadgeCustomProps> = ({
  label,
  isActive = false,
  onClick,
}) => {
  return (
    <button
      className={cn(
        "px-2 md:px-4 md:py-2 py-1 rounded-full font-semibold text-xs md:text-sm cursor-pointer whitespace-nowrap",
        isActive ? "bg-primaryLight text-primary" : "border  text-gray-600"
      )}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default BadgeCustom

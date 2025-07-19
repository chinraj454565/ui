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
        "px-4 py-2 rounded-full font-semibold text-sm cursor-pointer whitespace-nowrap",
        isActive ? "bg-primaryLight text-primary" : "border  text-gray-600"
      )}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default BadgeCustom

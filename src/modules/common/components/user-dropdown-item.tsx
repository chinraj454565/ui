import { Menu } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC, ReactNode } from "react"

interface UserDropdownItemProps {
  icon?: string
  title: string
  description: string
  href?: string
  onClick?: () => void
  disabled?: boolean
  leftSection?: ReactNode
}

const UserDropdownItem: FC<UserDropdownItemProps> = ({
  icon,
  title,
  description,
  href,
  onClick,
  disabled,
  leftSection,
}) => {
  return (
    <Link href={href || "#"}>
      <Menu.Item
        disabled={disabled}
        leftSection={
          leftSection ? (
            leftSection
          ) : (
            <Image
              src={`/icons/${icon}.svg`}
              alt={title}
              width={25}
              height={25}
            />
          )
        }
      >
        <div className='flex flex-col'>
          <p className='text-sm font-bold text-gray-700'>{title}</p>
          <p className='text-xs text-gray-500'>{description}</p>
        </div>
      </Menu.Item>
    </Link>
  )
}
export default UserDropdownItem

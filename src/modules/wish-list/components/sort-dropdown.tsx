"use client"
import { cn } from "@/libs/cn"
import { Button, Menu } from "@mantine/core"
import { useState, type FC } from "react"
import { IoChevronDown } from "react-icons/io5"

interface SortDropdownProps {}

const sortOptions = [
  { label: "Recently Added", value: "recently_added" },
  { label: "Brand name A-Z", value: "brand_name_a_z" },
  { label: "Brand name Z-A", value: "brand_name_z_a" },
  { label: "Price high to low", value: "price_high_to_low" },
  { label: "Price low to high", value: "price_low_to_high" },
]

const SortDropdown: FC<SortDropdownProps> = () => {
  const [sort, setSort] = useState<string>(sortOptions[0].value)
  return (
    <Menu>
      <Menu.Target>
        <Button
          variant='subtle'
          className='text-xs'
          color='primary'
          size='sm'
          rightSection={<IoChevronDown />}
        >
          Sort by: {sortOptions.find((option) => option.value === sort)?.label}
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        {sortOptions.map((option) => (
          <Menu.Item key={option.value} onClick={() => setSort(option.value)}>
            <span
              className={cn("font-bold", {
                "text-primary": sort === option.value,
              })}
            >
              {option.label}
            </span>
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )
}

export default SortDropdown

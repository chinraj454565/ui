"use client"
import IconStore from "@/components/icons/icon-store"
import { ActionIcon, Button, ScrollArea } from "@mantine/core"
import type { FC } from "react"
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineChevronDown,
} from "react-icons/hi2"

interface FilterNavProps {}

const FilterNav: FC<FilterNavProps> = () => {
  return (
    <ScrollArea h={60} className='w-full lg:hidden mt-4'>
      <div className='flex gap-2'>
        <ActionIcon color='black' radius='xl'>
          <HiOutlineAdjustmentsHorizontal size='20' />
        </ActionIcon>
        <Button
          variant='filled'
          className='font-normal text-xs'
          size='xs'
          classNames={{
            label: "text-[10px]",
          }}
          radius='xl'
          color='black'
          rightSection={<HiOutlineChevronDown size='12' />}
        >
          Sort: Best Selling
        </Button>
        <Button.Group>
          <Button
            leftSection={<IconStore className='text-white fill-current' />}
            variant='filled'
            color='black'
            size='xs'
            radius='xl'
          ></Button>
          <Button
            variant='filled'
            size='xs'
            classNames={{
              label: "text-[10px]",
            }}
            color='black'
            radius='xl'
          >
            Filter
          </Button>
        </Button.Group>
      </div>
    </ScrollArea>
  )
}

export default FilterNav

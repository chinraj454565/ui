"use client"
import { ActionIcon, Button, ScrollArea } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineChevronDown,
} from "react-icons/hi2"
import FilterModal from "./filter-modal"

interface FilterNavProps {}

const FilterNav: FC<FilterNavProps> = () => {
  const [opened, { open, close }] = useDisclosure(false)
  return (
    <ScrollArea h={60} className='w-full lg:hidden mt-4'>
      <div className='flex gap-2'>
        <ActionIcon size='lg' color='primary' radius='xl' onClick={open}>
          <HiOutlineAdjustmentsHorizontal size='20' />
        </ActionIcon>
        <Button
          variant='filled'
          className='font-normal text-xs'
          size='sm'
          radius='xl'
          color='primary'
          rightSection={<HiOutlineChevronDown size='12' />}
        >
          Sort: Best Selling
        </Button>
      </div>

      <FilterModal opened={opened} onClose={close} />
    </ScrollArea>
  )
}

export default FilterNav

"use client"
import { ActionIcon, Button, Divider, ScrollArea } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineChevronDown,
} from "react-icons/hi2"
import { LiaStoreAltSolid } from "react-icons/lia"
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
        <Button.Group>
          <Button
            leftSection={<LiaStoreAltSolid className=' w-5 h-5 fill-current' />}
            variant='filled'
            className='bg-gray-200 font-normal text-black text-xs'
            size='sm'
            color='gray'
            radius='xl'
          >
            Pickup
          </Button>
          <Divider orientation='vertical' className='border-white' />
          <Button
            variant='filled'
            size='sm'
            className='bg-gray-200 px-3 font-normal text-black text-xs'
            radius='xl'
            color='gray'
            rightSection={<HiOutlineChevronDown size='12' />}
          >
            Choose a store
          </Button>
        </Button.Group>
        <Button.Group>
          <Button
            leftSection={<LiaStoreAltSolid className=' w-5 h-5 fill-current' />}
            variant='filled'
            className='bg-gray-200 font-normal text-black text-xs'
            size='sm'
            color='gray'
            radius='xl'
          >
            Same day delivery
          </Button>
          <Divider orientation='vertical' className='border-white' />
          <Button
            variant='filled'
            size='sm'
            className='bg-gray-200 px-3 font-normal text-black text-xs'
            radius='xl'
            color='gray'
            rightSection={<HiOutlineChevronDown size='12' />}
          >
            Set your location
          </Button>
        </Button.Group>
        <Button.Group>
          <Button
            leftSection={<LiaStoreAltSolid className=' w-5 h-5 fill-current' />}
            variant='filled'
            className='bg-gray-200 font-normal text-black text-xs'
            size='sm'
            color='gray'
            radius='xl'
          >
            Ship To
          </Button>
          <Divider orientation='vertical' className='border-white' />
          <Button
            variant='filled'
            size='sm'
            className='bg-gray-200 px-3 font-normal text-black text-xs'
            radius='xl'
            color='gray'
            rightSection={<HiOutlineChevronDown size='12' />}
          >
            Set your location
          </Button>
        </Button.Group>
      </div>

      <FilterModal opened={opened} onClose={close} />
    </ScrollArea>
  )
}

export default FilterNav

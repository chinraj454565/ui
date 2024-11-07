import { ActionIcon, Rating, Skeleton } from "@mantine/core"
import { HiOutlineHeart } from "react-icons/hi2"

const SearchCardLoader = () => {
  return (
    <div className='group'>
      <div className='relative'>
        <Skeleton height={318} width={238} radius='sm' />
        <ActionIcon
          variant='subtle'
          radius='xl'
          className='absolute top-2 right-2'
          disabled
        >
          <HiOutlineHeart />
        </ActionIcon>
      </div>
      <Skeleton height={16} mt={8} width='60%' radius='sm' />
      <Skeleton height={16} mt={4} width='80%' radius='sm' />
      <Skeleton height={16} mt={4} width={100} radius='sm' />
      <div className='flex items-center gap-1 mt-1'>
        <Rating readOnly size='xs' value={0} />
        <Skeleton height={14} width={24} radius='sm' />
      </div>
      <Skeleton height={16} mt={4} width={120} radius='sm' />
    </div>
  )
}

export default SearchCardLoader

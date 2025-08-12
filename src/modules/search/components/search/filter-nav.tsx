"use client"
import { cn } from "@/libs/cn"
import { ActionIcon, Button, Divider } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { useQueryState } from "nuqs"
import { useState, type FC } from "react"
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2"
import { LuChevronDown } from "react-icons/lu"
import { useSearch } from "../../providers/search-provider"
import { currentSortBy } from "../sorter"
import FilterModal from "./filter-modal"
import SortModal from "./sort-modal"
interface FilterNavProps {}

interface FilterButtonProps {
  onClick: () => void
  active: boolean
  children?: React.ReactNode
  className?: string
}

const FilterButton: FC<FilterButtonProps> = ({
  onClick,
  active,
  children,
  className,
}) => {
  return (
    <Button
      variant={"filled"}
      color={active ? "primary" : "gray"}
      onClick={onClick}
      rightSection={<LuChevronDown size={10} />}
      className={cn(
        "whitespace-nowrap text-xs px-3 min-w-fit flex-shrink-0 font-normal ",
        {
          "bg-gray-100 text-gray-500": !active,
        },
        className
      )}
    >
      {children}
    </Button>
  )
}

const FilterNav: FC<FilterNavProps> = () => {
  const [sortBy] = useQueryState("sortBy")
  const [brandsQuery] = useQueryState("brands")
  const [attributesQuery] = useQueryState("attributes")
  const [minPriceQuery] = useQueryState("minPrice")
  const [maxPriceQuery] = useQueryState("maxPrice")
  const [minRatingQuery] = useQueryState("minRating")
  const { attributes, brands, ratingsCounts } = useSearch()
  const [activeFilter, setActiveFilter] = useState<"sort" | "filters" | null>(
    null
  )

  const handleOpen = (type: "sort" | "filters") => {
    setActiveFilter(type)
  }

  const handleClose = () => {
    setActiveFilter(null)
  }

  return (
    <>
      {/* Sticky Bottom Filter Bar */}
      <div
        className='lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white  flex justify-between px-4 py-2 shadow-md'
        style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
      >
        <Button
          fullWidth
          onClick={() => handleOpen("sort")}
          className='rounded-none text-xs md:text-sm border-none '
          variant='outline'
        >
          Sort By: {sortBy ? currentSortBy(sortBy) : "Relevance"}
        </Button>
        <Divider orientation='vertical' />
        <Button
          fullWidth
          onClick={() => handleOpen("filters")}
          className='rounded-none text-xs md:text-sm border-none'
          variant='outline'
        >
          Filter By
        </Button>
      </div>

      <SortModal
        opened={activeFilter === "sort"}
        onClose={handleClose}
        initialTab='sort'
      />

      <FilterModal
        opened={activeFilter === "filters"}
        onClose={handleClose}
        initialTab='filters'
      />
    </>
  )
}

export default FilterNav

"use client"
import { cn } from "@/libs/cn"
import { ActionIcon, Button } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { useQueryState } from "nuqs"
import { useState, type FC } from "react"
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2"
import { LuChevronDown } from "react-icons/lu"
import { useSearch } from "../../providers/search-provider"
import { currentSortBy } from "../sorter"
import FilterModal from "./filter-modal"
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
  const [minRatingQuery] = useQueryState("minRating")
  const [brandsQuery] = useQueryState("brands")
  const [attributesQuery] = useQueryState("attributes")
  const [minPriceQuery] = useQueryState("minPrice")
  const [maxPriceQuery] = useQueryState("maxPrice")
  const { attributes, brands, ratingsCounts } = useSearch()

  const [opened, { open, close }] = useDisclosure(false)
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  // Calculate the number of available filters with products
  const availableFilters = [
    true, // Sort is always available
    Object.values(ratingsCounts || {}).some((count: number) => count > 0),
    brands &&
      brands.length > 0 &&
      brands.some((brand: { productCount: number }) => brand.productCount > 0),
    true, // Price range is always available
    ...(attributes
      ?.filter((attr) => attr.values.some((value) => value.productCount > 0))
      .map(() => true) || []),
  ]

  // Count how many filters are available
  const filterCount = availableFilters.filter(Boolean).length

  // Handle filter button click - only set the initialTab for the modal
  const handleFilterClick = (filterType: string) => {
    setActiveFilter(filterType)
    open()
  }

  // Only render the filter navigation if there's more than one filter available
  if (filterCount <= 1) return null

  return (
    <div className='w-full lg:hidden mt-3'>
      <div className='flex items-center'>
        <div
          className='flex flex-nowrap w-full items-center gap-2 overflow-x-auto pb-2 pr-2 touch-pan-x'
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <ActionIcon
            size='md'
            color='primary'
            radius='xl'
            variant='filled'
            onClick={open}
            className='bg-primary/10'
          >
            <HiOutlineAdjustmentsHorizontal
              size='20'
              className='text-primary'
            />
          </ActionIcon>
          {/* Sort By button - always show */}
          <FilterButton
            active={sortBy ? true : false}
            onClick={() => handleFilterClick("sort")}
          >
            Sort By:
            {sortBy && sortBy !== "relevance"
              ? currentSortBy(sortBy)
              : "Relevance"}
          </FilterButton>

          {/* Rating filter - only show if there are ratings */}
          {Object.values(ratingsCounts || {}).some(
            (count: number) => count > 0
          ) && (
            <FilterButton
              active={minRatingQuery ? true : false}
              onClick={() => handleFilterClick("rating")}
            >
              Rating
            </FilterButton>
          )}

          {/* Brand filter - only show if there are brands with products */}
          {brands &&
            brands.length > 0 &&
            brands.some(
              (brand: { productCount: number }) => brand.productCount > 0
            ) && (
              <FilterButton
                active={brandsQuery ? true : false}
                onClick={() => handleFilterClick("brand")}
              >
                Brand
              </FilterButton>
            )}

          {/* Price Range filter - always show */}
          <FilterButton
            active={minPriceQuery || maxPriceQuery ? true : false}
            onClick={() => handleFilterClick("price-range")}
          >
            Price Range
          </FilterButton>

          {/* Dynamic attribute filters - only show attributes with product counts > 0 */}
          {attributes
            ?.filter((attribute) =>
              attribute.values.some((value) => value.productCount > 0)
            )
            .map((attribute) => {
              // Check if this attribute is active in the attributesQuery
              const parsedAttributes = attributesQuery
                ? JSON.parse(attributesQuery)
                : {}
              const isActive = parsedAttributes[attribute.code] !== undefined

              return (
                <FilterButton
                  key={attribute.code}
                  active={isActive ? true : false}
                  onClick={() => handleFilterClick(attribute.code)}
                >
                  {attribute.title}
                </FilterButton>
              )
            })}
        </div>
      </div>

      {/* Filter modal */}
      <FilterModal
        opened={opened}
        onClose={close}
        initialTab={activeFilter || "sort"}
      />
    </div>
  )
}

export default FilterNav

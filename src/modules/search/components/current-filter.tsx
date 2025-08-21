import { Rating } from "@mantine/core"
import { useSearchParams } from "next/navigation"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { LuX } from "react-icons/lu"
import { useSearch } from "../providers/search-provider"

const keyMap = {
  brands: "Brand",
  categories: "Category",
  collections: "Collection",
  minPrice: "Min Price",
  maxPrice: "Max Price",
  minRating: "Rating",
}

interface CurrentFilterProps {
  children?: ({
    removeFilter,
    removeAllFilters,
    filtered,
  }: {
    removeFilter: (key: string, value: string) => void
    removeAllFilters: () => void
    filtered: [string, string][]
  }) => React.ReactNode
  onRemove?: (key: string, value: string) => void
  temporaryFilters?: {
    [key: string]: string
  }
}

const CurrentFilter: FC<CurrentFilterProps> = ({
  children,
  onRemove,
  temporaryFilters,
}) => {
  const searchParams = useSearchParams()
  const allInObject = Object.fromEntries(searchParams.entries())
  const except = ["page", "limit", "sortBy", "q", "tag"]

  const filtered = Object.entries({
    ...allInObject,
    ...temporaryFilters,
  }).filter(([key, value]) => !except.includes(key) && value !== "")

  const [, setBrandsQuery] = useQueryState("brands")
  const [, setMinRatingQuery] = useQueryState("minRating")
  const [, setAttributesQuery] = useQueryState("attributes")
  const [, setMinPriceQuery] = useQueryState("minPrice")
  const [, setMaxPriceQuery] = useQueryState("maxPrice")
  const [, setInStockQuery] = useQueryState("inStock")
  const { brands } = useSearch() // Get brands from the search context

  const removeFilter = (key: string, value: string) => {
    if (key === "attributes") {
      setAttributesQuery((prev) => {
        if (!prev) return null
        const currentAttributes = JSON.parse(prev)
        Object.keys(currentAttributes).forEach((attrKey) => {
          currentAttributes[attrKey] = currentAttributes[attrKey].filter(
            (v: string) => v !== value
          )
          if (currentAttributes[attrKey].length === 0) {
            delete currentAttributes[attrKey]
          }
        })
        return Object.keys(currentAttributes).length > 0
          ? JSON.stringify(currentAttributes)
          : null
      })
    } else {
      switch (key) {
        case "brands":
          setBrandsQuery(
            (prev) =>
              prev
                ?.split(",")
                .filter((b) => b !== value)
                .join(",") || null
          )
          break
        case "minRating":
          setMinRatingQuery(null)
          break
        case "minPrice":
          setMinPriceQuery(null)
          break
        case "maxPrice":
          setMaxPriceQuery(null)
          break
        case "inStock":
          setInStockQuery(null)
          break
      }
    }
    onRemove?.(key, value)
  }

  const formatPriceRange = (
    minPrice: string | null,
    maxPrice: string | null
  ) => {
    if (
      minPrice &&
      minPrice !== "0" &&
      maxPrice &&
      maxPrice !== "0" &&
      maxPrice !== "undefined"
    ) {
      return `₹${minPrice}-₹${maxPrice}`
    } else if (maxPrice && (!minPrice || minPrice === "0")) {
      return `Under ₹${maxPrice}`
    } else if (
      minPrice &&
      minPrice !== "0" &&
      (!maxPrice || maxPrice === "undefined")
    ) {
      return `Over ₹${minPrice}`
    }
    return ""
  }

  const getBrandName = (handle: string) => {
    const brand = brands.find((b) => b.handle === handle)
    return brand ? brand.name : handle
  }

  const getStockStatus = (stock: boolean) => {
    return stock ? "In Stock" : "Sold out"
  }

  const removeAllFilters = () => {
    filtered.forEach(([key, value]) => {
      if (key === "attributes") {
        // Clear the entire attributes object
        setAttributesQuery(null)
        onRemove?.(key, value)
      } else {
        value.split(",").forEach((v) => {
          removeFilter(key, v)
        })
      }
    })
  }

  return (
    <div className='flex flex-nowrap hidden lg:flex-wrap w-full items-center gap-2 overflow-x-auto pb-2 pr-2 hide-scrollbar touch-pan-x max-w-full'>
      {filtered
        .filter(([_, value]) => value !== "")
        .map(([key, value]) => {
          if (key === "attributes") {
            const attributes = JSON.parse(value)
            return Object.entries(attributes).map(([attrKey, attrValues]) =>
              (attrValues as string[]).map((attrValue) => (
                <FilterTag
                  key={`${attrKey}-${attrValue}`}
                  label={attrValue}
                  onRemove={() => removeFilter("attributes", attrValue)}
                />
              ))
            )
          } else if (key === "minPrice" || key === "maxPrice") {
            // Only render the price FilterTag once
            if (key === "minPrice") {
              const minPrice = allInObject["minPrice"] || null
              const maxPrice = allInObject["maxPrice"] || null
              const priceRange = formatPriceRange(minPrice, maxPrice)

              if (priceRange) {
                return (
                  <FilterTag
                    key='price-range'
                    label={priceRange}
                    onRemove={() => {
                      setMinPriceQuery(null)
                      setMaxPriceQuery(null)
                    }}
                  />
                )
              }
            }
            return null
          } else if (key === "minRating") {
            return (
              <FilterTag
                key={key}
                label={
                  <div className='flex items-center'>
                    <Rating
                      value={parseInt(value)}
                      color='primary'
                      readOnly
                      size='sm'
                    />
                  </div>
                }
                onRemove={() => removeFilter(key, value)}
              />
            )
          } else if (key === "brands") {
            return value
              .split(",")
              .map((brandHandle) => (
                <FilterTag
                  key={`brand-${brandHandle}`}
                  label={getBrandName(brandHandle)}
                  onRemove={() => removeFilter(key, brandHandle)}
                />
              ))
          } else if (key === "inStock") {
            return (
              <FilterTag
                key={key}
                label={getStockStatus(value === "true")}
                onRemove={() => removeFilter(key, value)}
              />
            )
          } else {
            return (
              <FilterTag
                key={key}
                label={value}
                onRemove={() => removeFilter(key, value)}
              />
            )
          }
        })}
      {children &&
        children({
          removeFilter,
          removeAllFilters,
          filtered,
        })}
    </div>
  )
}

interface FilterTagProps {
  label: React.ReactNode
  onRemove: () => void
}

const FilterTag: FC<FilterTagProps> = ({ label, onRemove }) => (
  <div className='flex items-center  rounded-md px-3 py-1 max-w-full border border-gray'>
    <span className='text-sm mr-2 capitalize truncate text-gray-400'>
      {label}
    </span>
    <button
      onClick={onRemove}
      className='text-gray-500 hover:text-gray-700 flex-shrink-0'
    >
      <LuX size={16} />
    </button>
  </div>
)

export default CurrentFilter

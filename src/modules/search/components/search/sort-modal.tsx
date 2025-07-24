"use client"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import {
  Accordion,
  Anchor,
  Button,
  Checkbox,
  NumberInput,
  Radio,
  Rating,
  TextInput,
} from "@mantine/core"
import { useQueryState } from "nuqs"
import { useEffect, useState, type FC } from "react"
import { LuSearch } from "react-icons/lu"
import { useSearch } from "../../providers/search-provider"
import CurrentFilter from "../current-filter"
import { sortByOptions } from "../sorter"

interface SortModalProps {
  opened: boolean
  onClose: () => void
  initialTab?: string
  scrollTo?: "rating" | "brand" | "attributes" | "price-range" | "sort"
}

const SortModal: FC<SortModalProps> = ({
  opened,
  onClose,
  initialTab = "brand",
  scrollTo,
}) => {
  const [activeTabs, setActiveTabs] = useState<string[]>([
    scrollTo ?? initialTab,
  ])

  const [brandsQuery, setBrandsQuery] = useQueryState("brands")
  const [minRatingQuery, setMinRatingQuery] = useQueryState("minRating")
  const [attributesQuery, setAttributesQuery] = useQueryState("attributes")
  const [minPriceQuery, setMinPriceQuery] = useQueryState("minPrice")
  const [maxPriceQuery, setMaxPriceQuery] = useQueryState("maxPrice")
  const [sortBy, setSortBy] = useQueryState("sortBy")
  const [inStockQuery, setInStockQuery] = useQueryState("inStock")
  const [tempBrandsQuery, setTempBrandsQuery] = useState(brandsQuery)
  const [tempMinRatingQuery, setTempMinRatingQuery] = useState(minRatingQuery)
  const [tempAttributesQuery, setTempAttributesQuery] =
    useState(attributesQuery)
  const [tempMinPriceQuery, setTempMinPriceQuery] = useState(minPriceQuery)
  const [tempMaxPriceQuery, setTempMaxPriceQuery] = useState(maxPriceQuery)
  const [tempInStockQuery, setTempInStockQuery] = useState(inStockQuery)
  const [tempSortBy, setTempSortBy] = useState(sortBy)

  const { brands, attributes, ratingsCounts } = useSearch()

  const [brandSearch, setBrandSearch] = useState("")
  const [filteredBrands, setFilteredBrands] = useState(brands)

  useEffect(() => {
    if (!tempBrandsQuery) {
      setBrandSearch("")
    }
  }, [tempBrandsQuery])

  useEffect(() => {
    setFilteredBrands(
      brands.filter((brand) =>
        brand.name.toLowerCase().includes(brandSearch.toLowerCase())
      )
    )
  }, [brandSearch, brands])

  useEffect(() => {
    if (opened) {
      setActiveTabs([scrollTo ?? initialTab])
      setTempBrandsQuery(brandsQuery)
      setTempMinRatingQuery(minRatingQuery)
      setTempAttributesQuery(attributesQuery)
      setTempMinPriceQuery(minPriceQuery)
      setTempMaxPriceQuery(maxPriceQuery)
      setTempSortBy(sortBy)
    }
  }, [
    opened,
    initialTab,
    scrollTo,
    brandsQuery,
    minRatingQuery,
    attributesQuery,
    minPriceQuery,
    maxPriceQuery,
    sortBy,
  ])

  const handleAttributeChange = (
    attributeCode: string,
    value: string | string[]
  ) => {
    setTempAttributesQuery((prev) => {
      const currentAttributes = prev ? JSON.parse(prev) : {}
      if (Array.isArray(value)) {
        if (value.length === 0) {
          delete currentAttributes[attributeCode]
        } else {
          currentAttributes[attributeCode] = value
        }
      } else {
        if (value === "") {
          delete currentAttributes[attributeCode]
        } else {
          if (currentAttributes[attributeCode]) {
            if (currentAttributes[attributeCode].includes(value)) {
              currentAttributes[attributeCode] = currentAttributes[
                attributeCode
              ].filter((v: string) => v !== value)
              if (currentAttributes[attributeCode].length === 0) {
                delete currentAttributes[attributeCode]
              }
            } else {
              currentAttributes[attributeCode] = [
                ...currentAttributes[attributeCode],
                value,
              ]
            }
          } else {
            currentAttributes[attributeCode] = [value]
          }
        }
      }
      return Object.keys(currentAttributes).length > 0
        ? JSON.stringify(currentAttributes)
        : null
    })
  }

  return (
    <ResponsiveModal opened={opened} onClose={onClose} size='lg'>
      <Accordion multiple value={activeTabs} onChange={setActiveTabs}>
        <Accordion.Item value='sort'>
          <Accordion.Control>Sort By</Accordion.Control>
          <Accordion.Panel>
            <div className='flex flex-col space-y-3'>
              {sortByOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSortBy(option.value)
                    onClose()
                  }}
                  className={`text-left text-sm font-medium ${
                    sortBy === option.value ? "text-primary" : "text-gray-900"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>

      <div className='mt-3'>
        <div className='overflow-hidden w-full'>
          <CurrentFilter
            temporaryFilters={{
              brands: tempBrandsQuery || "",
              minRating: tempMinRatingQuery || "",
              attributes: tempAttributesQuery || "",
              minPrice: tempMinPriceQuery || "",
              maxPrice: tempMaxPriceQuery || "",
            }}
          ></CurrentFilter>
        </div>
      </div>
    </ResponsiveModal>
  )
}

export default SortModal

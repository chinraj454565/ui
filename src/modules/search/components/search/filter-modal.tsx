"use client"
import {
  Accordion,
  Checkbox,
  Modal,
  NumberInput,
  Radio,
  Rating,
  TextInput,
} from "@mantine/core"
import { useQueryState } from "nuqs"
import { useEffect, useState, type FC } from "react"
import { LuSearch } from "react-icons/lu"
import { useSearch } from "../../providers/search-provider"
import { sortByOptions } from "../sorter"

interface FilterModalProps {
  opened: boolean
  onClose: () => void
  initialTab?: string
  scrollTo?: "rating" | "brand" | "attributes" | "price-range" | "sort"
}

const FilterModal: FC<FilterModalProps> = ({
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

  const { brands, attributes, ratingsCounts } = useSearch()

  const [brandSearch, setBrandSearch] = useState("")
  const [filteredBrands, setFilteredBrands] = useState(brands)

  useEffect(() => {
    setFilteredBrands(
      brands.filter((brand) =>
        brand.name.toLowerCase().includes(brandSearch.toLowerCase())
      )
    )
  }, [brandSearch, brands])

  useEffect(() => {
    if (opened) {
      setActiveTabs([initialTab])
    }
  }, [opened, initialTab])

  const handleAttributeChange = (
    attributeCode: string,
    value: string | string[]
  ) => {
    setAttributesQuery((prev) => {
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
    <Modal opened={opened} onClose={onClose} title='Filters' size='lg'>
      <Accordion multiple value={activeTabs} onChange={setActiveTabs}>
        <Accordion.Item value='sort'>
          <Accordion.Control>Sort By</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={sortBy || "relevance"}
              onChange={(value) => setSortBy(value)}
            >
              <div className='space-y-2'>
                {sortByOptions.map((option) => (
                  <Radio
                    key={option.value}
                    value={option.value}
                    label={option.label}
                  />
                ))}
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='rating'>
          <Accordion.Control>Rating</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={minRatingQuery}
              onChange={(value) => setMinRatingQuery(value)}
            >
              <div className='space-y-2'>
                {[4, 3, 2, 1].map((rating) => (
                  <Radio
                    key={rating}
                    value={rating.toString()}
                    label={
                      <div className='flex items-center gap-1'>
                        <Rating
                          readOnly
                          value={rating}
                          size='xs'
                          color='primary'
                        />
                        <p className='text-sm whitespace-nowrap'>
                          {rating} & up ({ratingsCounts?.[rating]})
                        </p>
                      </div>
                    }
                  />
                ))}
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='brand'>
          <Accordion.Control id='brand'>Brand</Accordion.Control>
          <Accordion.Panel>
            <TextInput
              placeholder='Search brand'
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              leftSection={<LuSearch />}
            />
            <div className='mt-2 grid grid-cols-3 gap-2'>
              {filteredBrands.map((brand) => (
                <Checkbox
                  key={brand.id}
                  label={`${brand.name} (${brand.productCount})`}
                  checked={brandsQuery?.includes(brand.handle)}
                  onChange={(event) => {
                    if (event.target.checked) {
                      setBrandsQuery((prev) => {
                        if (prev) {
                          return [prev, brand.handle].join(",")
                        }
                        return brand.handle
                      })
                    } else {
                      setBrandsQuery((prev) => {
                        if (prev) {
                          return prev
                            .split(",")
                            .filter((b) => b !== brand.handle)
                            .join(",")
                        }
                        return null
                      })
                    }
                  }}
                />
              ))}
            </div>
          </Accordion.Panel>
        </Accordion.Item>

        {attributes?.map((attribute) => (
          <Accordion.Item key={attribute.code} value={attribute.code}>
            <Accordion.Control>{attribute.title}</Accordion.Control>
            <Accordion.Panel>
              <Checkbox.Group
                value={
                  attributesQuery
                    ? JSON.parse(attributesQuery)[attribute.code] || []
                    : []
                }
                onChange={(value) =>
                  handleAttributeChange(attribute.code, value)
                }
              >
                <div className='grid grid-cols-3 gap-2'>
                  {attribute.values.map((value) => (
                    <Checkbox
                      key={value.value}
                      label={`${value.value} (${value.productCount})`}
                      value={value.value}
                    />
                  ))}
                </div>
              </Checkbox.Group>
            </Accordion.Panel>
          </Accordion.Item>
        ))}

        <Accordion.Item value='price-range'>
          <Accordion.Control>Price Range</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={`${minPriceQuery}${
                maxPriceQuery ? "-" + maxPriceQuery : ""
              }`}
              onChange={(value) => {
                if (value === "custom") return
                const [min, max] = value.split("-")
                setMinPriceQuery(min)
                setMaxPriceQuery(max === "plus" ? null : max)
              }}
            >
              <div className='flex flex-col gap-2'>
                <Radio
                  label='Under ₹250'
                  value='0-250'
                  checked={minPriceQuery === "0" && maxPriceQuery === "250"}
                />
                <Radio
                  label='₹250 to ₹500'
                  value='250-500'
                  checked={minPriceQuery === "250" && maxPriceQuery === "500"}
                />
                <Radio
                  label='₹500 to ₹1000'
                  value='500-1000'
                  checked={minPriceQuery === "500" && maxPriceQuery === "1000"}
                />
                <Radio
                  label='₹1000 and above'
                  value='1000'
                  checked={minPriceQuery === "1000" && maxPriceQuery === "plus"}
                />

                <div className='flex flex-col gap-2'>
                  <div className='flex items-center gap-2'>
                    <NumberInput
                      placeholder='₹ Min'
                      leftSection='₹'
                      hideControls
                      min={0}
                      value={
                        minPriceQuery ? parseInt(minPriceQuery) : undefined
                      }
                      onChange={(value) => setMinPriceQuery(value.toString())}
                    />
                    <NumberInput
                      placeholder='₹ Max'
                      leftSection='₹'
                      hideControls
                      min={0}
                      value={
                        maxPriceQuery ? parseInt(maxPriceQuery) : undefined
                      }
                      onChange={(value) => setMaxPriceQuery(value.toString())}
                    />
                  </div>
                </div>
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </Modal>
  )
}

export default FilterModal

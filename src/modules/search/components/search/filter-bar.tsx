"use client"
import { useProductAttributes } from "@/modules/product/queries/use-product-attributes"
import {
  Accordion,
  Button,
  Checkbox,
  NumberInput,
  Radio,
  Rating,
  TextInput,
} from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"
import { usePathname } from "next/navigation"
import { useQueryState } from "nuqs"
import { forwardRef, useEffect, useState } from "react"
import { LuSearch } from "react-icons/lu"
import { useSearch } from "../../providers/search-provider"
import FilterModal from "./filter-modal"

interface FilterBarProps {
  onShowAllBrands?: () => void
}

const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(
  ({ onShowAllBrands }, ref) => {
    const [brandsQuery, setBrandsQuery] = useQueryState("brands", {
      clearOnDefault: true,
    })
    const [ingredientsQuery, setIngredientsQuery] = useQueryState("ingredients", {
      clearOnDefault: true,
    })
    const [minRatingQuery, setMinRatingQuery] = useQueryState("minRating", {
      clearOnDefault: true,
    })
    const [attributesQuery, setAttributesQuery] = useQueryState("attributes", {
      clearOnDefault: true,
    })
    const [minPriceQuery, setMinPriceQuery] = useQueryState("minPrice", {
      clearOnDefault: true,
    })
    const [maxPriceQuery, setMaxPriceQuery] = useQueryState("maxPrice", {
      clearOnDefault: true,
    })
    const [inStockQuery, setInStockQuery] = useQueryState("inStock", {
      clearOnDefault: true,
    })

    const pathname = usePathname()

    const { brands, ingredients = [], attributes, ratingsCounts } = useSearch()

    const [brandSearch, setBrandSearch] = useState("")
    const [ingredientSearch, setIngredientSearch] = useState("")
    const [filteredBrands, setFilteredBrands] = useState(brands)
    const [showAllBrandsModal, setShowAllBrandsModal] = useState(false)

    // Mobile detection
    const isMobile = useMediaQuery("(max-width: 768px)")

    // Local state for price inputs (separate from query state)
    const [localMinPrice, setLocalMinPrice] = useState<string>("")
    const [localMaxPrice, setLocalMaxPrice] = useState<string>("")

    // useEffect(() => {
    //   if (brands.length > 0) {
    //     setFilteredBrands(

    //     )
    //   } else {
    //     setFilteredBrands(brands)
    //   }
    // }, [brandSearch, brands])

    const { data: productAttributes, isLoading: isProductAttributesLoading } =
      useProductAttributes({
        limit: 1000,
      })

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

    // Sync local price state with query state
    useEffect(() => {
      setLocalMinPrice(minPriceQuery || "")
      setLocalMaxPrice(maxPriceQuery || "")
    }, [minPriceQuery, maxPriceQuery])

    useEffect(() => {
      if (!brandsQuery) {
        setBrandSearch("")
      }
    }, [brandsQuery])

    // Apply price filter function
    const handleApplyPriceFilter = () => {
      let minPrice = localMinPrice
      let maxPrice = localMaxPrice

      // Validation: swap values if min > max
      if (minPrice && maxPrice && parseInt(minPrice) > parseInt(maxPrice)) {
        const temp = minPrice
        minPrice = maxPrice
        maxPrice = temp
        setLocalMinPrice(minPrice)
        setLocalMaxPrice(maxPrice)
      }

      // Update query state
      setMinPriceQuery(minPrice || null)
      setMaxPriceQuery(maxPrice || null)
    }

    return (
      <Accordion multiple defaultValue={["rating", "brand"]}>
        {/* <Accordion.Item value='stock'>
          <Accordion.Control
            classNames={{
              label: "text-sm !font-bold hover:underline",
            }}
          >
            Stock
          </Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={inStockQuery}
              onChange={(value) => setInStockQuery(value)}
              className='grid gap-3'
            >
              <div className='grid gap-3'>
                <Radio
                  value='true'
                  label={
                    <div className='flex items-center gap-1'>
                      <p className='text-sm whitespace-nowrap'>In Stock</p>
                    </div>
                  }
                />
                <Radio
                  value='false'
                  label={
                    <div className='flex items-center gap-1'>
                      <p className='text-sm whitespace-nowrap'>Out of Stock</p>
                    </div>
                  }
                />
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item> */}
        <Accordion.Item value='rating'>
          <Accordion.Control
            classNames={{
              label: "text-sm !font-bold hover:underline",
            }}
          >
            Rating
          </Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={minRatingQuery}
              onChange={(value) => setMinRatingQuery(value)}
              className='grid gap-3'
            >
              <div className='grid gap-3'>
                <Radio
                  value='4'
                  label={
                    <div className='flex items-center gap-1'>
                      <Rating readOnly value={4} size='xs' color='primary' />
                      <p className='text-sm whitespace-nowrap'>
                        4 & up ({ratingsCounts?.[4]})
                      </p>
                    </div>
                  }
                />
                <Radio
                  value='3'
                  label={
                    <div className='flex items-center gap-1'>
                      <Rating readOnly value={3} size='xs' color='primary' />
                      <p className='text-sm whitespace-nowrap'>
                        3 & up ({ratingsCounts?.[3]})
                      </p>
                    </div>
                  }
                />
                <Radio
                  value='2'
                  label={
                    <div className='flex items-center gap-1'>
                      <Rating readOnly value={2} size='xs' color='primary' />
                      <p className='text-sm whitespace-nowrap'>
                        2 & up ({ratingsCounts?.[2]})
                      </p>
                    </div>
                  }
                />
                <Radio
                  value='1'
                  label={
                    <div className='flex items-center gap-1'>
                      <Rating readOnly value={1} size='xs' color='primary' />
                      <p className='text-sm whitespace-nowrap'>
                        1 & up ({ratingsCounts?.[1]})
                      </p>
                    </div>
                  }
                />
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>

        {!pathname.match(/^\/brands\/.+/i) &&
          brands
            .filter((brand) =>
              brand.name.toLowerCase().includes(brandSearch.toLowerCase())
            )
            .slice(0, 10).length > 0 && (
            <Accordion.Item value='brand' ref={ref}>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Brand
              </Accordion.Control>
              <Accordion.Panel>
                <TextInput
                  color='primary'
                  radius='xl'
                  leftSection={<LuSearch />}
                  placeholder='Search brand'
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                />
                <div className='flex flex-col gap-2 mt-4'>
                  {brands
                    .filter((brand) =>
                      brand.name
                        .toLowerCase()
                        .includes(brandSearch.toLowerCase())
                    )
                    .slice(0, 10)
                    .map((brand) => (
                      <Checkbox
                        key={brand.id}
                        label={`${brand?.name} (${brand.productCount})`}
                        color='primary'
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
                                return (
                                  prev
                                    .split(",")
                                    .filter((b) => b !== brand.handle)
                                    .join(",") || null
                                )
                              }
                              return null
                            })
                          }
                        }}
                        checked={
                          brandsQuery?.split(",").includes(brand.handle) ||
                          false
                        }
                      />
                    ))}
                </div>
                {brands.length > 10 && (
                  <button
                    className='text-sm text-blue-600 mt-2'
                    onClick={() => {
                      setShowAllBrandsModal(true)
                      onShowAllBrands?.()
                    }}
                  >
                    Show all
                  </button>
                )}
              </Accordion.Panel>
            </Accordion.Item>
          )}

        {ingredients
          .filter((ingredient) =>
            ingredient.name.toLowerCase().includes(ingredientSearch.toLowerCase())
          )
          .slice(0, 10).length > 0 && (
          <Accordion.Item value='ingredient'>
            <Accordion.Control
              classNames={{
                label: "text-sm !font-bold hover:underline",
              }}
            >
              Ingredient
            </Accordion.Control>
            <Accordion.Panel>
              <TextInput
                color='primary'
                radius='xl'
                leftSection={<LuSearch />}
                placeholder='Search ingredient'
                value={ingredientSearch}
                onChange={(e) => setIngredientSearch(e.target.value)}
              />
              <div className='flex flex-col gap-2 mt-4'>
                {ingredients
                  .filter((ingredient) =>
                    ingredient.name
                      .toLowerCase()
                      .includes(ingredientSearch.toLowerCase())
                  )
                  .slice(0, 10)
                  .map((ingredient) => (
                    <Checkbox
                      key={ingredient.id}
                      label={`${ingredient?.name} (${ingredient.productCount})`}
                      color='primary'
                      onChange={(event) => {
                        if (event.target.checked) {
                          setIngredientsQuery((prev) => {
                            if (prev) {
                              return [prev, ingredient.slug].join(",")
                            }
                            return ingredient.slug
                          })
                        } else {
                          setIngredientsQuery((prev) => {
                            if (prev) {
                              return (
                                prev
                                  .split(",")
                                  .filter((i) => i !== ingredient.slug)
                                  .join(",") || null
                              )
                            }
                            return null
                          })
                        }
                      }}
                      checked={
                        ingredientsQuery?.split(",").includes(ingredient.slug) ||
                        false
                      }
                    />
                  ))}
              </div>
              {ingredients.length > 10 && (
                <button
                  className='text-sm text-blue-600 mt-2'
                  onClick={() => {
                    // Could add a modal for showing all ingredients similar to brands
                  }}
                >
                  Show all
                </button>
              )}
            </Accordion.Panel>
          </Accordion.Item>
        )}

        {attributes?.map((attribute) => (
          <Accordion.Item key={attribute.code} value={attribute.code}>
            <Accordion.Control
              classNames={{
                label: "text-sm !font-bold hover:underline",
              }}
            >
              {attribute.title}
            </Accordion.Control>
            <Accordion.Panel>
              <div className='flex flex-col gap-2'>
                {/* {(attribute.type === ProductAttributeType.SELECT ||
                attribute.type === ProductAttributeType.MULTI_SELECT) && ( */}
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
                  <div className='space-y-2'>
                    {attribute.values.map((value) => (
                      <Checkbox
                        key={value.value}
                        label={`${value.value} (${value.productCount})`}
                        value={value.value}
                        color='primary'
                      />
                    ))}
                  </div>
                </Checkbox.Group>
                {/* )}
              {attribute.type === ProductAttributeType.TEXT && (
                <TextInput
                  color='primary'
                  radius='xl'
                  leftSection={<LuSearch />}
                  placeholder='Search'
                  onChange={(e) =>
                    handleAttributeChange(attribute.code, e.target.value)
                  }
                />
              )} */}
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        ))}

        <Accordion.Item value='price-range'>
          <Accordion.Control
            classNames={{
              label: "text-sm !font-bold hover:underline",
            }}
          >
            Price Range
          </Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={`${minPriceQuery}${
                maxPriceQuery ? "-" + maxPriceQuery : ""
              }`}
              onChange={(value) => {
                if (value === "custom") return
                const [min, max] = value.split("-")
                setMinPriceQuery(min)
                setMaxPriceQuery(max === "plus" ? "" : max)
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
                  checked={
                    minPriceQuery === "1000" &&
                    (maxPriceQuery === "plus" || maxPriceQuery === "")
                  }
                />

                <div className='flex flex-col gap-2'>
                  <div className='flex items-center gap-2'>
                    <NumberInput
                      placeholder='₹ Min'
                      leftSection='₹'
                      hideControls
                      min={0}
                      value={
                        localMinPrice ? parseInt(localMinPrice) : undefined
                      }
                      onChange={(value) => {
                        const stringValue = value?.toString() || ""
                        setLocalMinPrice(stringValue)
                        // On mobile, apply immediately
                        if (isMobile) {
                          let minPrice = stringValue
                          let maxPrice = localMaxPrice

                          // Validation: swap values if min > max
                          if (
                            minPrice &&
                            maxPrice &&
                            parseInt(minPrice) > parseInt(maxPrice)
                          ) {
                            const temp = minPrice
                            minPrice = maxPrice
                            maxPrice = temp
                            setLocalMinPrice(minPrice)
                            setLocalMaxPrice(maxPrice)
                          }

                          setMinPriceQuery(minPrice || null)
                          setMaxPriceQuery(maxPrice || null)
                        }
                      }}
                    />
                    <NumberInput
                      placeholder='₹ Max'
                      leftSection='₹'
                      hideControls
                      min={0}
                      value={
                        localMaxPrice ? parseInt(localMaxPrice) : undefined
                      }
                      onChange={(value) => {
                        const stringValue = value?.toString() || ""
                        setLocalMaxPrice(stringValue)
                        // On mobile, apply immediately
                        if (isMobile) {
                          let minPrice = localMinPrice
                          let maxPrice = stringValue

                          // Validation: swap values if min > max
                          if (
                            minPrice &&
                            maxPrice &&
                            parseInt(minPrice) > parseInt(maxPrice)
                          ) {
                            const temp = minPrice
                            minPrice = maxPrice
                            maxPrice = temp
                            setLocalMinPrice(
                              Math.abs(parseInt(minPrice)).toString()
                            )
                            setLocalMaxPrice(
                              Math.abs(parseInt(maxPrice)).toString()
                            )
                          }

                          setMinPriceQuery(
                            Math.abs(parseInt(minPrice)).toString() || null
                          )
                          setMaxPriceQuery(
                            Math.abs(parseInt(maxPrice)).toString() || null
                          )
                        }
                      }}
                    />
                  </div>
                  {!isMobile && (
                    <Button
                      variant='default'
                      size='sm'
                      onClick={handleApplyPriceFilter}
                      className='flex-shrink-0'
                    >
                      Apply
                    </Button>
                  )}
                </div>
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>

        {showAllBrandsModal && (
          <FilterModal
            opened={showAllBrandsModal}
            onClose={() => setShowAllBrandsModal(false)}
            scrollTo='brand'
          />
        )}
      </Accordion>
    )
  }
)

FilterBar.displayName = "FilterBar"

export default FilterBar

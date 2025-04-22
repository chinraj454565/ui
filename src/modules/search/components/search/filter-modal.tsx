"use client";
import {
  Accordion,
  Anchor,
  Button,
  Checkbox,
  Modal,
  NumberInput,
  Radio,
  Rating,
  TextInput,
} from "@mantine/core";
import { useQueryState } from "nuqs";
import { useEffect, useState, type FC } from "react";
import { LuSearch } from "react-icons/lu";
import { useSearch } from "../../providers/search-provider";
import CurrentFilter from "../current-filter";
import { sortByOptions } from "../sorter";

interface FilterModalProps {
  opened: boolean;
  onClose: () => void;
  initialTab?: string;
  scrollTo?: "rating" | "brand" | "attributes" | "price-range" | "sort";
}

const FilterModal: FC<FilterModalProps> = ({
  opened,
  onClose,
  initialTab = "brand",
  scrollTo,
}) => {
  const [activeTabs, setActiveTabs] = useState<string[]>([
    scrollTo ?? initialTab,
  ]);

  const [brandsQuery, setBrandsQuery] = useQueryState("brands");
  const [minRatingQuery, setMinRatingQuery] = useQueryState("minRating");
  const [attributesQuery, setAttributesQuery] = useQueryState("attributes");
  const [minPriceQuery, setMinPriceQuery] = useQueryState("minPrice");
  const [maxPriceQuery, setMaxPriceQuery] = useQueryState("maxPrice");
  const [sortBy, setSortBy] = useQueryState("sortBy");
  const [inStockQuery, setInStockQuery] = useQueryState("inStock");
  const [tempBrandsQuery, setTempBrandsQuery] = useState(brandsQuery);
  const [tempMinRatingQuery, setTempMinRatingQuery] = useState(minRatingQuery);
  const [tempAttributesQuery, setTempAttributesQuery] =
    useState(attributesQuery);
  const [tempMinPriceQuery, setTempMinPriceQuery] = useState(minPriceQuery);
  const [tempMaxPriceQuery, setTempMaxPriceQuery] = useState(maxPriceQuery);
  const [tempInStockQuery, setTempInStockQuery] = useState(inStockQuery);
  const [tempSortBy, setTempSortBy] = useState(sortBy);

  const { brands, attributes, ratingsCounts } = useSearch();

  const [brandSearch, setBrandSearch] = useState("");
  const [filteredBrands, setFilteredBrands] = useState(brands);

  useEffect(() => {
    if (!tempBrandsQuery) {
      setBrandSearch("");
    }
  }, [tempBrandsQuery]);

  useEffect(() => {
    setFilteredBrands(
      brands.filter((brand) =>
        brand.name.toLowerCase().includes(brandSearch.toLowerCase())
      )
    );
  }, [brandSearch, brands]);

  useEffect(() => {
    if (opened) {
      setActiveTabs([scrollTo ?? initialTab]);
      setTempBrandsQuery(brandsQuery);
      setTempMinRatingQuery(minRatingQuery);
      setTempAttributesQuery(attributesQuery);
      setTempMinPriceQuery(minPriceQuery);
      setTempMaxPriceQuery(maxPriceQuery);
      setTempSortBy(sortBy);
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
  ]);

  const handleAttributeChange = (
    attributeCode: string,
    value: string | string[]
  ) => {
    setTempAttributesQuery((prev) => {
      const currentAttributes = prev ? JSON.parse(prev) : {};
      if (Array.isArray(value)) {
        if (value.length === 0) {
          delete currentAttributes[attributeCode];
        } else {
          currentAttributes[attributeCode] = value;
        }
      } else {
        if (value === "") {
          delete currentAttributes[attributeCode];
        } else {
          if (currentAttributes[attributeCode]) {
            if (currentAttributes[attributeCode].includes(value)) {
              currentAttributes[attributeCode] = currentAttributes[
                attributeCode
              ].filter((v: string) => v !== value);
              if (currentAttributes[attributeCode].length === 0) {
                delete currentAttributes[attributeCode];
              }
            } else {
              currentAttributes[attributeCode] = [
                ...currentAttributes[attributeCode],
                value,
              ];
            }
          } else {
            currentAttributes[attributeCode] = [value];
          }
        }
      }
      return Object.keys(currentAttributes).length > 0
        ? JSON.stringify(currentAttributes)
        : null;
    });
  };

  const applyFilters = () => {
    setBrandsQuery(tempBrandsQuery);
    setMinRatingQuery(tempMinRatingQuery);
    setAttributesQuery(tempAttributesQuery);
    setMinPriceQuery(tempMinPriceQuery);
    setMaxPriceQuery(tempMaxPriceQuery);
    setSortBy(tempSortBy);
    setInStockQuery(tempInStockQuery);
    onClose();
  };

  return (
    <Modal opened={opened} onClose={onClose} title="Filters" size="lg">
      <Accordion multiple value={activeTabs} onChange={setActiveTabs}>
        <Accordion.Item value="sort">
          <Accordion.Control>Sort By</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={tempSortBy || "relevance"}
              onChange={(value) => setTempSortBy(value)}
            >
              <div className="space-y-2">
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

        {/* <Accordion.Item value='stock'>
          <Accordion.Control>Stock</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={tempInStockQuery}
              onChange={(value) => setTempInStockQuery(value)}
            >
              <div className='space-y-2'>
                <Radio value='true' label='In Stock' />
                <Radio value='false' label='Out of Stock' />
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item> */}

        <Accordion.Item value="rating">
          <Accordion.Control>Rating</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={tempMinRatingQuery}
              onChange={(value) => setTempMinRatingQuery(value)}
            >
              <div className="space-y-2">
                {[4, 3, 2, 1].map((rating) => (
                  <Radio
                    key={rating}
                    value={rating.toString()}
                    label={
                      <div className="flex items-center gap-1">
                        <Rating
                          readOnly
                          value={rating}
                          size="xs"
                          color="primary"
                        />
                        <p className="text-sm whitespace-nowrap">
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

        <Accordion.Item value="brand">
          <Accordion.Control id="brand">Brand</Accordion.Control>
          <Accordion.Panel>
            <TextInput
              placeholder="Search brand"
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              leftSection={<LuSearch />}
            />
            <div className="mt-2 grid grid-cols-3 gap-2">
              {filteredBrands.map((brand) => (
                <Checkbox
                  key={brand.id}
                  label={`${brand.name} (${brand.productCount})`}
                  checked={
                    tempBrandsQuery?.split(",").includes(brand.handle) || false
                  }
                  onChange={(event) => {
                    if (event.target.checked) {
                      setTempBrandsQuery((prev) => {
                        if (prev) {
                          return [prev, brand.handle].join(",");
                        }
                        return brand.handle;
                      });
                    } else {
                      setTempBrandsQuery((prev) => {
                        if (prev) {
                          const filtered = prev
                            .split(",")
                            .filter((b) => b !== brand.handle)
                            .join(",");
                          return filtered || null;
                        }
                        return null;
                      });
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
                  tempAttributesQuery
                    ? JSON.parse(tempAttributesQuery)[attribute.code] || []
                    : []
                }
                onChange={(value) =>
                  handleAttributeChange(attribute.code, value)
                }
              >
                <div className="grid grid-cols-3 gap-2">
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

        <Accordion.Item value="price-range">
          <Accordion.Control>Price Range</Accordion.Control>
          <Accordion.Panel>
            <Radio.Group
              value={`${tempMinPriceQuery}${
                tempMaxPriceQuery ? "-" + tempMaxPriceQuery : ""
              }`}
              onChange={(value) => {
                if (value === "custom") return;
                const [min, max] = value.split("-");
                setTempMinPriceQuery(min);
                setTempMaxPriceQuery(max === "plus" ? null : max);
              }}
            >
              <div className="flex flex-col gap-2">
                <Radio
                  label="Under ₹250"
                  value="0-250"
                  checked={
                    tempMinPriceQuery === "0" && tempMaxPriceQuery === "250"
                  }
                />
                <Radio
                  label="₹250 to ₹500"
                  value="250-500"
                  checked={
                    tempMinPriceQuery === "250" && tempMaxPriceQuery === "500"
                  }
                />
                <Radio
                  label="₹500 to ₹1000"
                  value="500-1000"
                  checked={
                    tempMinPriceQuery === "500" && tempMaxPriceQuery === "1000"
                  }
                />
                <Radio
                  label="₹1000 and above"
                  value="1000"
                  checked={
                    tempMinPriceQuery === "1000" && tempMaxPriceQuery === "plus"
                  }
                />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <NumberInput
                      placeholder="₹ Min"
                      leftSection="₹"
                      hideControls
                      min={0}
                      value={
                        tempMinPriceQuery
                          ? parseInt(tempMinPriceQuery)
                          : undefined
                      }
                      onChange={(value) =>
                        setTempMinPriceQuery(value.toString())
                      }
                    />
                    <NumberInput
                      placeholder="₹ Max"
                      leftSection="₹"
                      hideControls
                      min={0}
                      value={
                        tempMaxPriceQuery ? parseInt(tempMaxPriceQuery) : ""
                      }
                      onChange={(value) =>
                        setTempMaxPriceQuery(value.toString())
                      }
                    />
                  </div>
                </div>
              </div>
            </Radio.Group>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>

      <div className="mt-3">
        <CurrentFilter
          temporaryFilters={{
            brands: tempBrandsQuery || "",
            minRating: tempMinRatingQuery || "",
            attributes: tempAttributesQuery || "",
            minPrice: tempMinPriceQuery || "",
            maxPrice: tempMaxPriceQuery || "",
          }}
          onRemove={(key, value) => {
            switch (key) {
              case "brands":
                setTempBrandsQuery((prev) =>
                  prev
                    ? prev
                        .split(",")
                        .filter((b) => b !== value)
                        .join(",") || null
                    : null
                );
                break;
              case "minRating":
                setTempMinRatingQuery(null);
                break;
              case "attributes":
                setTempAttributesQuery((prev) => {
                  if (!prev) return null;
                  const currentAttributes = JSON.parse(prev);
                  Object.keys(currentAttributes).forEach((attrKey) => {
                    currentAttributes[attrKey] = currentAttributes[
                      attrKey
                    ].filter((v: string) => v !== value);
                    if (currentAttributes[attrKey].length === 0) {
                      delete currentAttributes[attrKey];
                    }
                  });
                  return Object.keys(currentAttributes).length > 0
                    ? JSON.stringify(currentAttributes)
                    : null;
                });
                break;
              case "minPrice":
                setTempMinPriceQuery(null);
                break;
              case "maxPrice":
                setTempMaxPriceQuery(null);
                break;
            }
          }}
        >
          {({ removeFilter, removeAllFilters, filtered }) => (
            <>
              <div className="flex gap-2 justify-between items-center">
                {filtered.length > 0 && (
                  <Anchor
                    className="text-xs pl-2"
                    onClick={() => {
                      // removeAllFilters()
                      console.log("removeAllFilters");
                      setTempBrandsQuery(null);
                      setTempMinRatingQuery(null);
                      setTempAttributesQuery(null);
                      setTempMinPriceQuery(null);
                      setTempMaxPriceQuery(null);
                      setTempSortBy(null);
                    }}
                  >
                    Clear All
                  </Anchor>
                )}
                <Button variant="filled" onClick={applyFilters}>
                  Show Results
                </Button>
              </div>
            </>
          )}
        </CurrentFilter>
      </div>
    </Modal>
  );
};

export default FilterModal;

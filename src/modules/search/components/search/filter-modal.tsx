"use client";
import ResponsiveModal from "@/modules/common/components/responsive-modal";
import {
  Accordion,
  Anchor,
  Button,
  Checkbox,
  NumberInput,
  Radio,
  Rating,
  Tabs,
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
  const [ingredientsQuery, setIngredientsQuery] = useQueryState("ingredients");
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

  const { brands, ingredients, attributes, ratingsCounts } = useSearch();

  const [brandSearch, setBrandSearch] = useState("");
  const [ingredientSearch, setIngredientSearch] = useState("");

  const [filteredBrands, setFilteredBrands] = useState(brands);
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    if (!tempBrandsQuery) {
      setBrandSearch("");
    }
  }, [tempBrandsQuery]);

  useEffect(() => {
    setFilteredBrands(
      brands.filter((brand) =>
        brand.name.toLowerCase().includes(brandSearch.toLowerCase()),
      ),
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
    value: string | string[],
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
    let minPrice = tempMinPriceQuery;
    let maxPrice = tempMaxPriceQuery;

    // Validation: swap values if min > max
    if (minPrice && maxPrice && parseInt(minPrice) > parseInt(maxPrice)) {
      const temp = minPrice;
      minPrice = maxPrice;
      maxPrice = temp;
      // Update temporary state to reflect the swap
      setTempMinPriceQuery(minPrice);
      setTempMaxPriceQuery(maxPrice);
    }

    setBrandsQuery(tempBrandsQuery);
    setMinRatingQuery(tempMinRatingQuery);
    setAttributesQuery(tempAttributesQuery);
    setMinPriceQuery(minPrice);
    setMaxPriceQuery(maxPrice);
    setSortBy(tempSortBy);
    setInStockQuery(tempInStockQuery);
    onClose();
  };

  const handleResetFilters = () => {
    setTempBrandsQuery(null);
    setTempMinRatingQuery(null);
    setTempAttributesQuery(null);
    setTempMinPriceQuery(null);
    setTempMaxPriceQuery(null);
  };

  return (
    <ResponsiveModal opened={opened} onClose={onClose} title="Filter by">
      <Tabs
        value={activeTab}
        onChange={(val) => {
          if (val !== null) {
            setActiveTab(val);
          }
        }}
        orientation="vertical"
        variant="default"
      >
        <Tabs.List>
          <Tabs.Tab value="brand">Brand</Tabs.Tab>
          <Tabs.Tab value="rating">Rating</Tabs.Tab>
          {attributes?.map((attr) => (
            <Tabs.Tab key={attr.code} value={attr.code}>
              {attr.title}
            </Tabs.Tab>
          ))}
          <Tabs.Tab value="price-range">Price Range</Tabs.Tab>
        </Tabs.List>

        {/* Brand Tab */}
        <Tabs.Panel value="brand" className="ms-4">
          <TextInput
            placeholder="Search brand"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            leftSection={<LuSearch />}
          />
          <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-2">
            {filteredBrands.map((brand) => (
              <Checkbox
                key={brand.id}
                label={`${brand.name} (${brand.productCount})`}
                checked={
                  tempBrandsQuery?.split(",").includes(brand.handle) || false
                }
                onChange={(event) => {
                  if (event.target.checked) {
                    setTempBrandsQuery((prev) =>
                      prev ? [prev, brand.handle].join(",") : brand.handle,
                    );
                  } else {
                    setTempBrandsQuery((prev) =>
                      prev
                        ? prev
                            .split(",")
                            .filter((b) => b !== brand.handle)
                            .join(",") || null
                        : null,
                    );
                  }
                }}
              />
            ))}
          </div>
        </Tabs.Panel>

        {/* Rating Tab */}
        <Tabs.Panel value="rating" className="ms-4">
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
        </Tabs.Panel>

        {ingredients
          .filter((ingredient) =>
            ingredient.name
              .toLowerCase()
              .includes(ingredientSearch.toLowerCase()),
          )
          .slice(0, 10).length > 0 && (
          <Accordion.Item value="ingredient">
            <Accordion.Control
              classNames={{
                label: "text-sm !font-bold hover:underline",
              }}
            >
              Ingredient
            </Accordion.Control>
            <Accordion.Panel>
              <TextInput
                color="primary"
                radius="xl"
                leftSection={<LuSearch />}
                placeholder="Search ingredient"
                value={ingredientSearch}
                onChange={(e) => setIngredientSearch(e.target.value)}
              />
              <div className="flex flex-col gap-2 mt-4">
                {ingredients
                  .filter((ingredient) =>
                    ingredient.name
                      .toLowerCase()
                      .includes(ingredientSearch.toLowerCase()),
                  )
                  .slice(0, 10)
                  .map((ingredient) => (
                    <Checkbox
                      key={ingredient.id}
                      label={`${ingredient?.name} (${ingredient.productCount})`}
                      color="primary"
                      onChange={(event) => {
                        if (event.target.checked) {
                          setIngredientsQuery((prev) => {
                            if (prev) {
                              return [prev, ingredient.slug].join(",");
                            }
                            return ingredient.slug;
                          });
                        } else {
                          setIngredientsQuery((prev) => {
                            if (prev) {
                              return (
                                prev
                                  .split(",")
                                  .filter((i) => i !== ingredient.slug)
                                  .join(",") || null
                              );
                            }
                            return null;
                          });
                        }
                      }}
                      checked={
                        ingredientsQuery
                          ?.split(",")
                          .includes(ingredient.slug) || false
                      }
                    />
                  ))}
              </div>
              {ingredients.length > 10 && (
                <button
                  className="text-sm text-blue-600 mt-2"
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

        {/* Attribute Tabs */}
        {attributes?.map((attribute) => (
          <Tabs.Panel
            key={attribute.code}
            value={attribute.code}
            className="ms-4"
          >
            <Checkbox.Group
              value={
                tempAttributesQuery
                  ? JSON.parse(tempAttributesQuery)[attribute.code] || []
                  : []
              }
              onChange={(value) => handleAttributeChange(attribute.code, value)}
            >
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {attribute.values.map((value) => (
                  <Checkbox
                    key={value.value}
                    label={`${value.value} (${value.productCount})`}
                    value={value.value}
                  />
                ))}
              </div>
            </Checkbox.Group>
          </Tabs.Panel>
        ))}

        {/* Price Range Tab */}
        <Tabs.Panel value="price-range" className="ms-4">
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
              <Radio label="Under ₹250" value="0-250" />
              <Radio label="₹250 to ₹500" value="250-500" />
              <Radio label="₹500 to ₹1000" value="500-1000" />
              <Radio label="₹1000 and above" value="1000" />

              {/* Custom Inputs */}
              <div className="flex items-center gap-2 mt-2">
                <NumberInput
                  placeholder="₹ Min"
                  leftSection="₹"
                  hideControls
                  min={0}
                  value={
                    tempMinPriceQuery ? parseInt(tempMinPriceQuery) : undefined
                  }
                  onChange={(value) => setTempMinPriceQuery(value.toString())}
                />
                <NumberInput
                  placeholder="₹ Max"
                  leftSection="₹"
                  hideControls
                  min={0}
                  value={tempMaxPriceQuery ? parseInt(tempMaxPriceQuery) : ""}
                  onChange={(value) => setTempMaxPriceQuery(value.toString())}
                />
              </div>
            </div>
          </Radio.Group>
        </Tabs.Panel>
      </Tabs>

      <div className="mt-3">
        <div className="overflow-hidden w-full">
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
                      : null,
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
                      className="text-xs pl-2 text-nowrap"
                      onClick={removeAllFilters}
                    >
                      Clear All
                    </Anchor>
                  )}
                </div>
              </>
            )}
          </CurrentFilter>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <Button variant="filled" onClick={applyFilters}>
            Show Results
          </Button>

          <Button variant="outline" color="gray" onClick={handleResetFilters}>
            Reset
          </Button>
        </div>
      </div>
    </ResponsiveModal>
  );
};

export default FilterModal;

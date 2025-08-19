import { Button, Menu } from "@mantine/core"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { LuChevronDown } from "react-icons/lu"

export const sortByOptions = [
  { label: "Relevance", value: "relevance" },
  { label: "Best Selling", value: "best-selling" },
  { label: "Top Rated", value: "top-rated" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "New", value: "new" },
]

export const currentSortBy = (sortBy: string) => {
  return (
    sortByOptions.find((option) => option.value === sortBy)?.label ??
    "Relevance"
  )
}

interface SorterProps {}

const Sorter: FC<SorterProps> = ({}) => {
  const [sortBy, setSortBy] = useQueryState("sortBy")
  return (
    <Menu shadow='md' width={200}>
      <Menu.Target>
        <Button
          variant='transparent'
          className='text-black font-normal'
          rightSection={<LuChevronDown size={12} />}
        >
          Sort By:&nbsp;
          <strong>
            {sortByOptions.find((option) => option.value === sortBy)?.label ??
              "Relevance"}
          </strong>
        </Button>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item onClick={() => setSortBy("relevance")}>Relevance</Menu.Item>
        <Menu.Item onClick={() => setSortBy("best-selling")}>
          Best Selling
        </Menu.Item>
        <Menu.Item onClick={() => setSortBy("top-rated")}>Top Rated</Menu.Item>
        <Menu.Item onClick={() => setSortBy("price-asc")}>
          Price: Low to High
        </Menu.Item>
        <Menu.Item onClick={() => setSortBy("price-desc")}>
          Price: High to Low
        </Menu.Item>

        <Menu.Item onClick={() => setSortBy("new")}>New</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}
export default Sorter

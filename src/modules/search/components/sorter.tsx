import { Button, Menu } from "@mantine/core"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { LuChevronDown } from "react-icons/lu"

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
          Sort By: <strong>{sortBy ?? "Relevance"}</strong>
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

import { useSearchParams } from "next/navigation"
import type { FC } from "react"

const keyMap = {
  brands: "Brand",
  categories: "Category",
  collections: "Collection",
  minPrice: "Min Price",
  maxPrice: "Max Price",
  minRating: "Rating",
}
interface CurrentFilterProps {}

const CurrentFilter: FC<CurrentFilterProps> = ({}) => {
  const searchParams = useSearchParams()
  const allInObject = Object.fromEntries(searchParams.entries())
  const except = ["page", "limit", "sortBy", "q"]
  const filtered = Object.entries(allInObject).filter(
    ([key]) => !except.includes(key)
  )
  return (
    <div>
      {filtered.map(([key, value]) => (
        <div key={key}>
          <span className='text-gray-500 text-sm'>
            {key !== "attributes" ? keyMap[key as keyof typeof keyMap] : key}:
          </span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  )
}
export default CurrentFilter

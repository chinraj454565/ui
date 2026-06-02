import { Button, Menu } from "@mantine/core"
import { useQueryState } from "nuqs"
import { type FC } from "react"
import { IoChevronDown } from "react-icons/io5"

// The new GET /store/orders contract does not accept date-range
// filters, so this component is purely cosmetic now — it writes to the
// `dateRange` URL param but nothing reads it server-side. Kept as a
// local literal type so the build doesn't break; safe to delete the
// component entirely once the order-history layout drops it.
type DateRange =
  | "today"
  | "last-7-days"
  | "last-30-days"
  | "last-60-days"
  | "last-90-days"
  | "2025"
  | "2024"
  | "2023"
  | "2022"
  | "2021"
  | "custom"

interface RangeInputProps {}

const rangeOptions = [
  {
    label: "Today",
    value: "today",
  },
  {
    label: "Last 7 days",
    value: "last-7-days",
  },
  {
    label: "Last 30 days",
    value: "last-30-days",
  },
  {
    label: "Last 60 days",
    value: "last-60-days",
  },
  {
    label: "Last 90 days",
    value: "last-90-days",
  },
  {
    label: "2025",
    value: "2025",
  },
  {
    label: "2024",
    value: "2024",
  },
  {
    label: "2023",
    value: "2023",
  },
  {
    label: "2022",
    value: "2022",
  },
  {
    label: "2021",
    value: "2021",
  },
  {
    label: "Older",
    value: "custom",
  },
]

const RangeInput: FC<RangeInputProps> = () => {
  const [currentRange, setCurrentRange] = useQueryState("dateRange", {
    defaultValue: "last-30-days" as DateRange,
    parse: (value) => value,
    serialize: (value) => value,
  })
  return (
    <>
      <Menu>
        <Menu.Target>
          <Button rightSection={<IoChevronDown />} variant='default' size='xs'>
            {currentRange === "custom"
              ? "Older"
              : rangeOptions.find((range) => range.value === currentRange)
                  ?.label}
          </Button>
        </Menu.Target>
        <Menu.Dropdown>
          {rangeOptions.map((range) => (
            <Menu.Item
              key={range.value}
              onClick={() => setCurrentRange(range.value)}
            >
              {range.label}
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>
    </>
  )
}

export default RangeInput

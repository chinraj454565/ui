import { Button, Menu } from "@mantine/core"
import { useState, type FC } from "react"
import { IoChevronDown } from "react-icons/io5"

interface RangeInputProps {}

const RangeInput: FC<RangeInputProps> = () => {
  const [currentRange, setCurrentRange] = useState<string>("Last 30 days")
  return (
    <Menu>
      <Menu.Target>
        <Button rightSection={<IoChevronDown />} variant='default' size='xs'>
          {currentRange}
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={() => setCurrentRange("Last 30 days")}>
          Last 30 days
        </Menu.Item>
        <Menu.Item onClick={() => setCurrentRange("Last 60 days")}>
          Last 60 days
        </Menu.Item>
        <Menu.Item onClick={() => setCurrentRange("Last 90 days")}>
          Last 90 days
        </Menu.Item>
        <Menu.Item onClick={() => setCurrentRange("2024")}>2024</Menu.Item>
        <Menu.Item onClick={() => setCurrentRange("2023")}>2023</Menu.Item>
        <Menu.Item onClick={() => setCurrentRange("2022")}>2022</Menu.Item>
        <Menu.Item onClick={() => setCurrentRange("2021")}>2021</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}

export default RangeInput

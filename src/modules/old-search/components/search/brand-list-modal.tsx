import { Checkbox, Modal, TextInput } from "@mantine/core"
import { FC, useEffect, useState } from "react"
import { LuSearch } from "react-icons/lu"

interface BrandListModalProps {
  isOpen: boolean
  onClose: () => void
  brands: { id: string; name: string; handle: string; productCount: number }[]
  selectedBrands: string[]
  onBrandToggle: (brandHandle: string) => void
}

const BrandListModal: FC<BrandListModalProps> = ({
  isOpen,
  onClose,
  brands,
  selectedBrands,
  onBrandToggle,
}) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredBrands, setFilteredBrands] = useState(brands)

  useEffect(() => {
    setFilteredBrands(
      brands.filter((brand) =>
        brand.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  }, [searchTerm, brands])

  return (
    <Modal opened={isOpen} onClose={onClose} title='All Brands' size='lg'>
      <TextInput
        placeholder='Search brands'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        leftSection={<LuSearch />}
        mb='md'
      />
      <div style={{ maxHeight: "60vh", overflowY: "auto" }}>
        {filteredBrands.map((brand) => (
          <Checkbox
            key={brand.id}
            label={`${brand.name} (${brand.productCount})`}
            checked={selectedBrands.includes(brand.handle)}
            onChange={() => onBrandToggle(brand.handle)}
            mb='xs'
          />
        ))}
      </div>
    </Modal>
  )
}

export default BrandListModal

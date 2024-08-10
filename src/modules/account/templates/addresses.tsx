import type { FC } from "react"
import AddressItem from "../components/address-item"

interface AddressesTemplateProps {}

const AddressesTemplate: FC<AddressesTemplateProps> = () => {
  return (
    <div className='divide-y mt-5'>
      <AddressItem withData isDefault />
      <AddressItem />
    </div>
  )
}

export default AddressesTemplate

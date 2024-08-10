import AddressesTemplate from "@/modules/account/templates/addresses"
import type { FC } from "react"

interface AddressPageProps {}

const AddressPage: FC<AddressPageProps> = () => {
  return (
    <>
      <h1 className='md:text-2xl text-xl font-bold pb-5 border-b-4 border-black'>
        Saved Addresses
      </h1>

      <AddressesTemplate />
    </>
  )
}

export default AddressPage

import BrandsSearchTemplate from "@/modules/brands/templates/search"
import type { FC } from "react"

interface BrandsPageProps {
  params: {
    handler: string
  }
}

const BrandsPage: FC<BrandsPageProps> = ({ params }) => {
  const { handler } = params
  return (
    <>
      <BrandsSearchTemplate brands={handler} />
    </>
  )
}

export default BrandsPage

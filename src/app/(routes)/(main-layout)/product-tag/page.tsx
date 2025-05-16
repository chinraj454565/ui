import ProductTagTemplate from "@/modules/product-tag/templates"
import { type FC } from "react"

interface PageProps {
  searchParams: {
    tag: string
  }
}

const Page: FC<PageProps> = ({ searchParams }) => {
  return <ProductTagTemplate />
}

export default Page

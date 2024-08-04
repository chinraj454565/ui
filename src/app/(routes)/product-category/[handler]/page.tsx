import CategoryTemplate from "@/modules/categories/templates/single"
import type { FC } from "react"

interface PageProps {}

const Page: FC<PageProps> = () => {
  return (
    <>
      <CategoryTemplate />
    </>
  )
}

export default Page

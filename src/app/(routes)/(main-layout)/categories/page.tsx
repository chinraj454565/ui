import CategoryTemplate from "@/modules/category-landing/templates"
import type { FC } from "react"

interface CategoriesPageProps {}

const CategoriesPage: FC<CategoriesPageProps> = () => {
  return (
    <>
      <CategoryTemplate />
    </>
  )
}

export default CategoriesPage

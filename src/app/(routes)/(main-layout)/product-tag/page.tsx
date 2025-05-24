import ProductTagTemplate from "@/modules/product-tag/templates"
import { type FC } from "react"
// import { Metadata } from "next"



interface PageProps {
  searchParams: {
    tag: string
  }
}

// export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
//   const tag = searchParams.tag || "Product Tag";
//   return {
//     title: tag,
//   };
// }

const Page: FC<PageProps> = ({ searchParams }) => {
  return <ProductTagTemplate />
}

export default Page

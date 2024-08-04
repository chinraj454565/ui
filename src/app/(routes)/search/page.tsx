import SearchTemplate from "@/modules/search/templates"
import { type FC } from "react"

interface PageProps {
  searchParams: {
    q: string
  }
}

const Page: FC<PageProps> = ({ searchParams }) => {
  return <SearchTemplate search={searchParams.q} />
}

export default Page

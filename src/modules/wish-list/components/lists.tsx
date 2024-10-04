"use client"

import { usePagination } from "@/modules/common/hooks/usePagination"
import type { FC } from "react"
import { useWishLists } from "../queries/use-wish-lists"
import WishlistProduct from "./wishlist-product"

interface WishListListsProps {}

const WishListLists: FC<WishListListsProps> = ({}) => {
  const { requestParams } = usePagination()
  const { data } = useWishLists(requestParams())

  console.log(data)

  return (
    <div>
      {data?.data?.data?.map((item) => (
        <WishlistProduct key={item.id} product={item} />
      ))}
    </div>
  )
}
export default WishListLists

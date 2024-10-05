"use client"

import { useWishLists } from "@/modules/wish-list/queries/use-wish-lists"
import type { FC } from "react"
import WishlistItem from "./wishlist-item"

interface WishListListsProps {}

const WishListLists: FC<WishListListsProps> = ({}) => {
  const { data } = useWishLists({
    limit: 5,
    page: 1,
  })

  console.log(data)

  return (
    <div className='divide-y'>
      {data?.data?.data?.map((item) => (
        <WishlistItem key={item.id} product={item} />
      ))}
    </div>
  )
}
export default WishListLists

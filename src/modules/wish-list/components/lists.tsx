"use client"

import { usePagination } from "@/modules/common/hooks/usePagination"
import { Pagination } from "@mantine/core"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { useWishLists } from "../queries/use-wish-lists"
import WishlistProduct from "./wishlist-product"
import WishlistProductSkeleton from "./wishlist-product-skeleton"

interface WishListListsProps {}

const WishListLists: FC<WishListListsProps> = ({}) => {
  const [page, setPage] = useQueryState("page")

  const { requestParams } = usePagination()
  const { data, isLoading } = useWishLists(requestParams())

  if (isLoading) {
    return (
      <>
        <WishlistProductSkeleton />
        <WishlistProductSkeleton />
        <WishlistProductSkeleton />
        <WishlistProductSkeleton />
        <WishlistProductSkeleton />
        <WishlistProductSkeleton />
      </>
    )
  }

  return (
    <div className='space-y-5'>
      {data?.data?.data?.map((item) => (
        <WishlistProduct key={item.id} product={item} />
      ))}

      {data?.data?.data?.length === 0 && (
        <div className='text-center text-lg font-semibold text-gray-500'>
          No products in your wish list
        </div>
      )}

      {data?.data?.data?.length!! > 0 && (
        <div className='flex justify-between items-center'>
          <p className='text-sm text-gray-500'>
            Showing{" "}
            {(data?.data?.meta?.currentPage!! - 1) *
              data?.data?.meta?.perPage!! +
              1}{" "}
            -
            {Math.min(
              data?.data?.meta?.currentPage!! * data?.data?.meta?.perPage!!,
              data?.data?.meta?.total!!
            )}
            &nbsp; of {data?.data?.meta?.total} products
          </p>
          <Pagination
            total={data?.data?.meta?.lastPage!!}
            value={data?.data?.meta?.currentPage!!}
            onChange={(page) => {
              setPage(page.toString())
            }}
          />
        </div>
      )}
    </div>
  )
}
export default WishListLists

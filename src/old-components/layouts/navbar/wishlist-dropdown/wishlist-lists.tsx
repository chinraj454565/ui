"use client"

import ResponseRender from "@/components/common/response-render"
import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import { IUserListProduct } from "@/modules/types/user-list"
import { useWishLists } from "@/modules/wish-list/queries/use-wish-lists"
import { Button } from "@mantine/core"
import type { FC } from "react"
import WishlistItem from "./wishlist-item"

interface WishListListsProps {}

const WishListLists: FC<WishListListsProps> = ({}) => {
  const { data } = useWishLists({
    limit: 5,
    page: 1,
  })

  const { setCurrentView } = useAuthModalStore()

  console.log(data)

  return (
    <div className='divide-y'>
      <ResponseRender<IUserListProduct[]>
        data={data?.data?.data! || []}
        render={(data) => (
          <>
            {data?.map((item) => (
              <WishlistItem key={item.id} product={item} />
            ))}
          </>
        )}
        empty={
          <div className='flex flex-col items-center justify-center h-full py-4'>
            <p className='text-sm text-center font-semibold mb-4 px-2'>
              Use your Loves list to keep track of your favorite products.
            </p>
            <SignedOut>
              <div className='flex gap-2'>
                <Button
                  onClick={() => setCurrentView("sign-in-email")}
                  variant='deafult'
                >
                  Sign In
                </Button>
                <Button onClick={() => setCurrentView("sign-up-email")}>
                  Create Account
                </Button>
              </div>
            </SignedOut>
          </div>
        }
      />
    </div>
  )
}
export default WishListLists

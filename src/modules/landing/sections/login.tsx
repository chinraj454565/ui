"use client"

import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import { Button } from "@mantine/core"
import { IoArrowForward } from "react-icons/io5"

export default function LoginSection() {
  const { setCurrentView, setIsModalOpened } = useAuthModalStore()

  return (
    <SignedOut>
      <div className='container'>
        <Button
          onClick={() => {
            setCurrentView("sign-in-email")
          }}
          classNames={{
            inner: "w-full",
            label: "w-full flex justify-between",
          }}
          fullWidth
        >
          <span>Login & Explore wide range of products and rewards</span>
          <span className='flex gap-2s'>
            Login <IoArrowForward />
          </span>
        </Button>
      </div>
    </SignedOut>
  )
}

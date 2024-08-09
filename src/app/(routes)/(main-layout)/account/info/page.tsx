import ProfileTemplate from "@/modules/account/templates/profile"
import { Metadata } from "next"
import type { FC } from "react"

interface ProfilePageProps {}

export const metadata: Metadata = {
  title: "Account Information",
  description: "Account Information",
  keywords: "Account Information",
  robots: "index, follow",
}

const ProfilePage: FC<ProfilePageProps> = () => {
  return (
    <>
      <h1 className='md:text-2xl text-xl font-bold pb-5 border-b-4 border-black'>
        Account Infomation
      </h1>

      <ProfileTemplate />
    </>
  )
}

export default ProfilePage

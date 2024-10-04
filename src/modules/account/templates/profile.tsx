"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { Anchor } from "@mantine/core"
import type { FC } from "react"
import EmailUpdate from "../rows/email-update"
import NameUpdate from "../rows/name-update"

interface ProfileTemplateProps {}

const ProfileTemplate: FC<ProfileTemplateProps> = () => {
  const { customer } = useSession()
  return (
    <div className='overflow-x-auto'>
      <table className='w-full overflow-auto my-5 [&_td]:py-4 [&_td]:border-b [&_td]:border-gray-200 [&_td]:px-4 [&_td]:text-sm [&_td]:font-medium'>
        <NameUpdate />
        {customer?.provider == "local" && <EmailUpdate />}
        {customer?.provider == "local" && (
          <tr>
            <td className='text-sm font-medium'>Password</td>
            <td className='text-sm'>********</td>
            <td>
              <Anchor href='/account/info/edit' size='sm'>
                Edit
              </Anchor>
            </td>
          </tr>
        )}
        {/* <tr>
          <td className='text-sm font-medium'>Birthday</td>
          <td className='text-sm'>
            <div>
              <p className='font-semibold'>October 13</p>
              <p>
                If you need to change your birth date, <br /> please call beauty
                bran at <br />
                <Anchor href='tel:1877-BeautyBran' size='sm'>
                  1 877-BeautyBran
                </Anchor>
                .
              </p>
            </div>
          </td>
          <td>
            <Anchor href='/account/info/edit' size='sm'>
              Edit
            </Anchor>
          </td>
        </tr> */}
        <tr>
          <td className='text-sm font-medium'>Account Ownership</td>
          <td className='text-sm'>Your account is currently open</td>
          <td>
            <Anchor href='/account/info/edit' size='sm'>
              Close Account
            </Anchor>
          </td>
        </tr>
      </table>
    </div>
  )
}

export default ProfileTemplate

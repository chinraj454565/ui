  import { useSession } from "@/modules/auth/queries/use-session"
  import { Anchor } from "@mantine/core"
  import { useDisclosure } from "@mantine/hooks"
  import type { FC } from "react"
  import ProfileUpdateModal from "../modals/profile-update-modal"

  interface NameUpdateProps {}

  const NameUpdate: FC<NameUpdateProps> = ({}) => {
    const { customer } = useSession()
    const [editOpen, { open, close }] = useDisclosure(false)
    return (
      <tr>
        <td className='text-sm font-medium'>Name</td>
        <td className='text-sm max-w-[100px] whitespace-break-spaces text-wrap md:max-w-full  w-full'>
          {customer?.firstName} {customer?.lastName}
        </td>
        <td>
          <Anchor onClick={open} size='sm'>
            Edit
          </Anchor>
          <ProfileUpdateModal open={editOpen} onClose={close} />
        </td>
      </tr>
    )
  }

  export default NameUpdate

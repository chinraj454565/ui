import { Anchor } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import PasswordUpdateModal from "../modals/password-update-modal"

interface PasswordUpdateProps {}

const PasswordUpdate: FC<PasswordUpdateProps> = ({}) => {
  const [opened, { open, close }] = useDisclosure(false)
  return (
    <tr>
      <td className='text-sm font-medium'>Password</td>
      <td className='text-sm  max-w-[100px] whitespace-break-spaces text-wrap md:max-w-full w-full'>
        ********
      </td>
      <td>
        <Anchor onClick={open} size='sm'>
          Edit
        </Anchor>
        <PasswordUpdateModal opened={opened} onClose={close} />
      </td>
    </tr>
  )
}

export default PasswordUpdate

import ResponsiveModal from "@/modules/common/components/responsive-modal"
import {
  Button,
  Group,
  List,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core"
import { addDays, format } from "date-fns"
import { FC } from "react"
import { TbArrowRight, TbCheck, TbInfoCircle } from "react-icons/tb"

interface AccountDeletedModalProps {
  open: boolean
  onClose: () => void
}

const AccountDeletedModal: FC<AccountDeletedModalProps> = ({
  open,
  onClose,
}) => {
  // Calculate the date 30 days from now for account permanent deletion
  const permanentDeletionDate = format(addDays(new Date(), 30), "MMMM d, yyyy")

  const handleReturnHome = () => {
    window.location.href = "/"
  }

  return (
    <ResponsiveModal
      opened={open}
      onClose={onClose}
      title={<Title order={3}>Account Successfully Deactivated</Title>}
      size='lg'
      closeOnClickOutside={false}
      closeOnEscape={false}
      withCloseButton={false}
      centered
    >
      <Stack gap='lg'>
        <Paper p='md' withBorder>
          <Stack gap='md'>
            <Group>
              <ThemeIcon color='green' size='lg' radius='xl'>
                <TbCheck size={20} />
              </ThemeIcon>
              <Text fw={600} size='lg'>
                Your account has been deactivated
              </Text>
            </Group>

            <Text>
              Your account has been successfully deactivated. You have been
              logged out of all devices.
            </Text>
          </Stack>
        </Paper>

        <Paper p='md' withBorder>
          <Stack gap='md'>
            <Group>
              <ThemeIcon color='blue' size='lg' radius='xl'>
                <TbInfoCircle size={20} />
              </ThemeIcon>
              <Text fw={600} size='lg'>
                Important Information
              </Text>
            </Group>

            <Text>
              Your account will remain recoverable for the next 30 days. After
              that, your personal information will be permanently anonymized.
            </Text>

            <Text fw={600}>Recovery deadline: {permanentDeletionDate}</Text>

            <Text>To recover your account during this period:</Text>

            <List
              spacing='xs'
              size='sm'
              center
              icon={
                <ThemeIcon color='teal' size='sm' radius='xl'>
                  <TbArrowRight size={14} />
                </ThemeIcon>
              }
            >
              <List.Item>Simply log in with your email and password</List.Item>
              <List.Item>
                Or use your Google or Apple account if you used those to sign up
              </List.Item>
              <List.Item>
                Your account will be automatically restored with all your data
              </List.Item>
            </List>
          </Stack>
        </Paper>

        <Paper p='md' withBorder>
          <Stack gap='md'>
            <Text fw={600} size='lg'>
              Benefits of keeping your account active:
            </Text>

            <List
              spacing='xs'
              size='sm'
              center
              icon={
                <ThemeIcon color='green' size='sm' radius='xl'>
                  <TbCheck size={14} />
                </ThemeIcon>
              }
            >
              <List.Item>
                Access to your order history and tracking information
              </List.Item>
              <List.Item>
                Saved payment methods and shipping addresses
              </List.Item>
              <List.Item>
                Personalized recommendations based on your preferences
              </List.Item>
              <List.Item>
                Reward points and special offers for members
              </List.Item>
            </List>
          </Stack>
        </Paper>

        <Group justify='center' mt='md'>
          <Button size='md' onClick={handleReturnHome}>
            Return to Home Page
          </Button>
        </Group>
      </Stack>
    </ResponsiveModal>
  )
}

export default AccountDeletedModal

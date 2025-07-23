import {
  useConfirmDeleteAccount,
  useRequestDeleteAccount,
  useVerifyDeleteAccountOtp,
} from "@/modules/auth/mutations/use-delete-account"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import {
  Alert,
  Button,
  Group,
  Stack,
  Stepper,
  Text,
  TextInput,
} from "@mantine/core"
import { useQueryClient } from "@tanstack/react-query"
import { addDays, format } from "date-fns"
import { useState, type FC } from "react"
import { TbAlertCircle } from "react-icons/tb"
import AccountDeletedModal from "./account-deleted-modal"

interface DeleteAccountModalProps {
  open: boolean
  onClose: () => void
}

const DeleteAccountModal: FC<DeleteAccountModalProps> = ({ open, onClose }) => {
  // Calculate the date 30 days from now for account permanent deletion
  const permanentDeletionDate = format(addDays(new Date(), 30), "MMMM d, yyyy")

  // State for the stepper
  const [activeStep, setActiveStep] = useState(0)

  // State for OTP
  const [otp, setOtp] = useState("")
  const [verifiedOtp, setVerifiedOtp] = useState("")

  // State for showing the account deleted modal
  const [showDeletedModal, setShowDeletedModal] = useState(false)

  // Mutations
  const requestDeleteAccountMutation = useRequestDeleteAccount()
  const verifyOtpMutation = useVerifyDeleteAccountOtp()
  const confirmDeleteAccountMutation = useConfirmDeleteAccount()

  const queryClient = useQueryClient()

  // Handle request OTP
  const handleRequestOtp = () => {
    requestDeleteAccountMutation.mutate(undefined, {
      onSuccess: () => {
        setActiveStep(1)
      },
    })
  }

  // Handle verify OTP
  const handleVerifyOtp = () => {
    if (!otp || otp.length !== 6) {
      return
    }

    verifyOtpMutation.mutate(otp, {
      onSuccess: () => {
        setVerifiedOtp(otp)
        setActiveStep(2)
      },
    })
  }

  // Handle confirm deletion
  const handleConfirmDeletion = () => {
    confirmDeleteAccountMutation.mutate(verifiedOtp, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["session"] })
        // Show the account deleted modal
        setShowDeletedModal(true)
        // Close the current modal
        handleClose()
      },
    })
  }

  // Handle modal close - reset state
  const handleClose = () => {
    setActiveStep(0)
    setOtp("")
    setVerifiedOtp("")
    onClose()
  }

  // Handle closing the deleted account modal
  const handleCloseDeletedModal = () => {
    setShowDeletedModal(false)
  }

  return (
    <>
      <ResponsiveModal
        opened={open}
        onClose={handleClose}
        title='Delete Your Account'
        size='lg'
      >
        <Stack gap='md'>
          <Alert
            icon={<TbAlertCircle size={16} />}
            title='Important Information'
            color='red'
          >
            Please read this information carefully before proceeding.
          </Alert>

          <Stepper active={activeStep} color='red'>
            <Stepper.Step
              label='Request Verification'
              description='Send verification code'
            >
              <Text mt='md'>
                We&apos;re sorry to see you go. Before you proceed with deleting
                your account, please understand what will happen:
              </Text>

              <Stack gap='xs' ml='md' mt='md'>
                <Text>• Your account will be deactivated immediately</Text>
                <Text>
                  • You will lose access to your order history and saved
                  information
                </Text>
                <Text>
                  • Your personal information will be anonymized after 30 days
                </Text>
                <Text>
                  • You can recover your account by logging in within 30 days
                </Text>
              </Stack>

              <Text fw={600} mt='md'>
                Your account will be permanently anonymized on{" "}
                {permanentDeletionDate} if you don&apos;t recover it.
              </Text>

              <Text mt='md'>
                To recover your account within the 30-day window, simply log in
                with your email/password or through Google or Apple
                authentication.
              </Text>

              <Group mt='xl' justify='flex-end'>
                <Button variant='outline' onClick={handleClose}>
                  Cancel
                </Button>
                <Button
                  color='red'
                  onClick={handleRequestOtp}
                  loading={requestDeleteAccountMutation.isPending}
                >
                  Request Verification Code
                </Button>
              </Group>
            </Stepper.Step>

            <Stepper.Step
              label='Verify Code'
              description='Enter the code from your email'
            >
              <Text mt='md'>
                We&apos;ve sent a 6-digit verification code to your email
                address. Please enter it below to continue with the account
                deletion process.
              </Text>

              <TextInput
                label='Verification Code'
                placeholder='Enter 6-digit code'
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                mt='md'
              />

              <Text size='xs' mt='xs' c='dimmed'>
                The code will expire in 10 minutes. If you didn&apos;t receive
                the code, you can go back and request a new one.
              </Text>

              <Group mt='xl' justify='flex-end'>
                <Button variant='outline' onClick={() => setActiveStep(0)}>
                  Back
                </Button>
                <Button
                  color='red'
                  onClick={handleVerifyOtp}
                  loading={verifyOtpMutation.isPending}
                  disabled={!otp || otp.length !== 6}
                >
                  Verify Code
                </Button>
              </Group>
            </Stepper.Step>

            <Stepper.Step
              label='Confirm Deletion'
              description='Final confirmation'
            >
              <Text mt='md' fw={600}>
                Are you absolutely sure you want to delete your account?
              </Text>

              <Text mt='md'>
                This action will deactivate your account immediately. You will
                have 30 days to recover your account by logging in again.
              </Text>

              <Text mt='md' fw={600}>
                After {permanentDeletionDate}, your personal information will be
                permanently anonymized.
              </Text>

              <Group mt='xl' justify='flex-end'>
                <Button variant='outline' onClick={() => setActiveStep(1)}>
                  Back
                </Button>
                <Button
                  color='red'
                  onClick={handleConfirmDeletion}
                  loading={confirmDeleteAccountMutation.isPending}
                >
                  Delete My Account
                </Button>
              </Group>
            </Stepper.Step>
          </Stepper>
        </Stack>
      </ResponsiveModal>

      {/* Account deleted success modal */}
      <AccountDeletedModal
        open={showDeletedModal}
        onClose={handleCloseDeletedModal}
      />
    </>
  )
}

export default DeleteAccountModal

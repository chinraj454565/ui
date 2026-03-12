"use client"

import {
  Card,
  Text,
  Stack,
  TextInput,
  Button,
  Group,
  Badge,
  Alert,
} from "@mantine/core"
import { FaWallet, FaEdit, FaCheck, FaTimes, FaExclamationTriangle } from "react-icons/fa"
import { useState, type FC } from "react"
import { useUpdateAffiliateProfile } from "../mutations/use-update-affiliate-profile"

interface PaymentSettingsProps {
  upiId?: string
  approvedAmount?: number
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

const PaymentSettings: FC<PaymentSettingsProps> = ({ upiId: initialUpiId, approvedAmount = 0 }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [upiId, setUpiId] = useState(initialUpiId || "")
  const [error, setError] = useState("")

  const updateProfile = useUpdateAffiliateProfile()

  const validateUpiId = (value: string): boolean => {
    if (!value || value.trim() === "") return true
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/
    return upiRegex.test(value.trim())
  }

  const handleSave = () => {
    setError("")

    const trimmedUpiId = upiId.trim()
    if (trimmedUpiId && !validateUpiId(trimmedUpiId)) {
      setError("Invalid UPI ID format. Expected format: username@bankname")
      return
    }

    updateProfile.mutate(
      { upiId: trimmedUpiId || undefined },
      {
        onSuccess: () => {
          setIsEditing(false)
        },
      }
    )
  }

  const handleCancel = () => {
    setUpiId(initialUpiId || "")
    setError("")
    setIsEditing(false)
  }

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="md">
        <Group gap="xs">
          <FaWallet className="text-primary" />
          <Text size="lg" fw={600}>
            Payment Settings
          </Text>
        </Group>
        {!isEditing && (
          <Button
            variant="subtle"
            size="xs"
            leftSection={<FaEdit size={12} />}
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        )}
      </Group>

      <Stack gap="md">
        {!isEditing ? (
          <>
            <div>
              <Text size="xs" c="dimmed" tt="uppercase" fw={700} mb={4}>
                UPI ID
              </Text>
              {initialUpiId ? (
                <Badge size="lg" variant="light" color="green">
                  {initialUpiId}
                </Badge>
              ) : (
                <Text size="sm" c="dimmed" fs="italic">
                  Not set - Add your UPI ID to receive payments
                </Text>
              )}
            </div>

            {!initialUpiId && approvedAmount > 0 && (
              <Alert color="red" variant="light" icon={<FaExclamationTriangle />}>
                <Text size="sm" fw={500}>
                  You have {formatCurrency(approvedAmount)} ready for payout!
                </Text>
                <Text size="sm">
                  Add your UPI ID now to receive your earnings.
                </Text>
              </Alert>
            )}

            {!initialUpiId && approvedAmount === 0 && (
              <Alert color="yellow" variant="light">
                <Text size="sm">
                  Please add your UPI ID to receive commission payouts. Without a
                  UPI ID, we won&apos;t be able to transfer your earnings.
                </Text>
              </Alert>
            )}

            {initialUpiId && approvedAmount > 0 && (
              <Alert color="green" variant="light" icon={<FaCheck />}>
                <Text size="sm">
                  {formatCurrency(approvedAmount)} is ready for payout and will be transferred to your UPI soon.
                </Text>
              </Alert>
            )}
          </>
        ) : (
          <>
            <TextInput
              label="UPI ID"
              placeholder="yourname@upi"
              description="Enter your UPI ID (e.g., yourname@paytm, yourname@ybl)"
              value={upiId}
              onChange={(e) => {
                setUpiId(e.target.value)
                setError("")
              }}
              error={error}
            />

            <Group justify="flex-end" gap="xs">
              <Button
                variant="subtle"
                size="sm"
                color="gray"
                leftSection={<FaTimes size={12} />}
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                leftSection={<FaCheck size={12} />}
                onClick={handleSave}
                loading={updateProfile.isPending}
                className="bg-primary"
              >
                Save
              </Button>
            </Group>
          </>
        )}
      </Stack>
    </Card>
  )
}

export default PaymentSettings

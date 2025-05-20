"use client"

import { Button, Group, Stack, Text } from "@mantine/core"
import { ReactNode } from "react"

interface ConfirmModalProps {
  /**
   * Modal content
   */
  children: ReactNode

  /**
   * Confirm button label
   */
  confirmLabel: string

  /**
   * Cancel button label
   */
  cancelLabel: string

  /**
   * Function to call when confirm button is clicked
   */
  onConfirm: () => void

  /**
   * Function to call when cancel button is clicked
   */
  onCancel: () => void
}

/**
 * Confirmation modal component
 */
export default function ConfirmModal({
  children,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Stack gap='md'>
      {typeof children === "string" ? <Text>{children}</Text> : children}

      <Group justify='end' gap='sm'>
        <Button variant='outline' onClick={onCancel}>
          {cancelLabel}
        </Button>

        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </Group>
    </Stack>
  )
}

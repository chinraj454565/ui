"use client"

import { Button } from "@mantine/core"
import { useState } from "react"
import { useModals } from "./modal-manager"

export default function ModalTest() {
  const [count, setCount] = useState(0)
  const { openModal, openConfirmModal } = useModals()

  const handleOpenModal = () => {
    openModal({
      title: "Test Modal",
      children: (
        <div className="p-4">
          <p>This is a test modal with animation.</p>
          <p>Count: {count}</p>
          <Button onClick={() => setCount(count + 1)} className="mt-4">
            Increment Count
          </Button>
        </div>
      ),
    })
  }

  const handleOpenConfirmModal = () => {
    openConfirmModal({
      title: "Confirm Action",
      children: (
        <div>
          <p>Are you sure you want to perform this action?</p>
        </div>
      ),
      onConfirm: () => console.log("Confirmed"),
      onCancel: () => console.log("Cancelled"),
    })
  }

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Modal Animation Test</h1>
      <div className="space-x-4">
        <Button onClick={handleOpenModal}>Open Regular Modal</Button>
        <Button onClick={handleOpenConfirmModal}>Open Confirm Modal</Button>
      </div>
    </div>
  )
}

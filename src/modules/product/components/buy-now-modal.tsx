"use client"
import CartBaseProvider from "@/providers/cart-base-provider"
import { FC, useEffect, useState } from "react"
import BuyNowConfirmationModal from "./buy-now-confirmation-modal"
import BuyNowPaymentModal from "./buy-now-payment-modal"

interface BuyNowModalProps {
  opened: boolean
  onClose: () => void
  cartId: string
}

type BuyNowStep = "payment" | "confirmation"

const BuyNowModal: FC<BuyNowModalProps> = ({ opened, onClose, cartId }) => {
  const [currentStep, setCurrentStep] = useState<BuyNowStep>("payment")

  useEffect(() => {
    if (opened) {
      setCurrentStep("payment")
    }
  }, [opened])

  const handlePaymentComplete = () => {
    setCurrentStep("confirmation")
  }

  const handleBackToPayment = () => {
    setCurrentStep("payment")
  }

  return (
    <CartBaseProvider cartId={cartId}>
      {currentStep === "payment" && (
        <BuyNowPaymentModal
          opened={opened}
          onClose={onClose}
          onPaymentComplete={handlePaymentComplete}
        />
      )}

      {currentStep === "confirmation" && (
        <BuyNowConfirmationModal
          opened={opened}
          onClose={onClose}
          onBack={handleBackToPayment}
        />
      )}
    </CartBaseProvider>
  )
}

export default BuyNowModal

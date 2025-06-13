"use client"
import { FC, useState, useEffect } from "react"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import CartBaseProvider from "@/providers/cart-base-provider"
import BuyNowPaymentModal from "./buy-now-payment-modal"
import BuyNowConfirmationModal from "./buy-now-confirmation-modal"

interface BuyNowModalProps {
  opened: boolean
  onClose: () => void
  cartId: string
}

type BuyNowStep = "payment" | "confirmation"

const BuyNowModal: FC<BuyNowModalProps> = ({ opened, onClose, cartId }) => {
  const [currentStep, setCurrentStep] = useState<BuyNowStep>("payment")

  // Reset to payment step when modal opens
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

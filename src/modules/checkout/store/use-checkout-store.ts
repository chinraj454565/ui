import { create } from "zustand"

type CheckoutStep = "shipping" | "payment" | "review"

interface CheckoutState {
  currentStep: CheckoutStep
  isAddressValid: boolean
  isPaymentValid: boolean
  setCurrentStep: (step: CheckoutStep) => void
  setAddressValid: (isValid: boolean) => void
  setPaymentValid: (isValid: boolean) => void
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  currentStep: "shipping",
  isAddressValid: false,
  isPaymentValid: false,
  setCurrentStep: (step) => set({ currentStep: step }),
  setAddressValid: (isValid) => set({ isAddressValid: isValid }),
  setPaymentValid: (isValid) => set({ isPaymentValid: isValid }),
}))

import { IAddress } from "@/modules/types/address"
import { create } from "zustand"

type CheckoutStep = "shipping" | "payment" | "review"
type PaymentMethod = "cashOnDelivery" | "card" | null

interface CheckoutState {
  currentStep: CheckoutStep
  selectedAddress: IAddress | null
  selectedPaymentMethod: PaymentMethod
  isAddressValid: boolean
  isPaymentValid: boolean
  setCurrentStep: (step: CheckoutStep) => void
  setSelectedAddress: (address: IAddress | null) => void
  setSelectedPaymentMethod: (method: PaymentMethod) => void
  setAddressValid: (isValid: boolean) => void
  setPaymentValid: (isValid: boolean) => void
  reset: () => void
}

const initialState = {
  currentStep: "shipping" as CheckoutStep,
  selectedAddress: null,
  selectedPaymentMethod: null,
  isAddressValid: false,
  isPaymentValid: false,
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  ...initialState,
  setCurrentStep: (step) => set({ currentStep: step }),
  setSelectedAddress: (address) => set({ selectedAddress: address }),
  setSelectedPaymentMethod: (method) => set({ selectedPaymentMethod: method }),
  setAddressValid: (isValid) => set({ isAddressValid: isValid }),
  setPaymentValid: (isValid) => set({ isPaymentValid: isValid }),
  reset: () => set(initialState),
}))

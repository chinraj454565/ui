import { IAddress } from "@/modules/types/address"
import { create } from "zustand"

type CheckoutStep = "shipping" | "payment" | "review"
export type PaymentMethod =
  | "cashOnDelivery"
  | "card"
  | "phonepe"
  | "ccavenue"
  | null

interface CheckoutState {
  currentStep: CheckoutStep
  isCreatingAddress: boolean
  editingAddress: boolean
  editingPaymentMethod: boolean
  selectedAddress: IAddress | null
  selectedPaymentMethod: PaymentMethod
  isAddressValid: boolean
  isPaymentValid: boolean
  tempSelectedId: string | null
  orderNote: string
  showAddressList: boolean
  internallyEditingAddress: boolean
  setCurrentStep: (step: CheckoutStep) => void
  setSelectedAddress: (address: IAddress | null) => void
  setSelectedPaymentMethod: (method: PaymentMethod) => void
  setAddressValid: (isValid: boolean) => void
  setPaymentValid: (isValid: boolean) => void
  setTempSelectedId: (id: string | null) => void
  setEditingAddress: (editing: boolean) => void
  setEditingPaymentMethod: (editing: boolean) => void
  setIsCreatingAddress: (creating: boolean) => void
  setOrderNote: (note: string) => void
  reset: () => void
  setShowAddressList: (show: boolean) => void
  setInternallyEditingAddress: (editing: boolean) => void
}

const initialState = {
  currentStep: "shipping" as CheckoutStep,
  editingAddress: false,
  editingPaymentMethod: false,
  selectedAddress: null,
  selectedPaymentMethod: null,
  isAddressValid: false,
  isPaymentValid: false,
  tempSelectedId: null,
  isCreatingAddress: false,
  showAddressList: false,
  internallyEditingAddress: false,
  orderNote: "",
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  ...initialState,
  setOrderNote: (note) => set({ orderNote: note }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setSelectedAddress: (address) => set({ selectedAddress: address }),
  setSelectedPaymentMethod: (method) => set({ selectedPaymentMethod: method }),
  setAddressValid: (isValid) => set({ isAddressValid: isValid }),
  setPaymentValid: (isValid) => set({ isPaymentValid: isValid }),
  setTempSelectedId: (id) => set({ tempSelectedId: id }),
  setEditingAddress: (editing) => set({ editingAddress: editing }),
  setEditingPaymentMethod: (editing) => set({ editingPaymentMethod: editing }),
  setIsCreatingAddress: (creating) => set({ isCreatingAddress: creating }),
  reset: () => set(initialState),
  setShowAddressList: (show) => set({ showAddressList: show }),
  setInternallyEditingAddress: (editing) =>
    set({ internallyEditingAddress: editing }),
}))

import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from "react"

export interface CheckoutContextProps {
  isAddressValid: boolean
  addressSelected: string | null

  setAddressSelected: (addressId: string) => void
  isPaymentMethodValid: boolean
  paymentMethodSelected: "cashOnDelivery" | "card" | null
  setPaymentMethodSelected: (
    paymentMethod: "cashOnDelivery" | "card" | null
  ) => void
}

export const CheckoutContext = createContext<CheckoutContextProps>({
  isAddressValid: false,
  addressSelected: null,
  setAddressSelected: () => {},
  isPaymentMethodValid: false,
  paymentMethodSelected: null,
  setPaymentMethodSelected: () => {},
})

interface CheckoutProviderReturn {}

interface CheckoutProviderProps {
  children: ReactNode
}

export const CheckoutProvider: FC<CheckoutProviderProps> = ({ children }) => {
  const { cart } = useCartManager()

  const [addressSelected, setAddressSelected] = useState<string | null>(
    cart?.shippingAddressId || null
  )

  const [paymentMethodSelected, setPaymentMethodSelected] = useState<
    "cashOnDelivery" | "card" | null
  >(cart?.paymentMethod || null)

  const isAddressValid = useMemo(() => {
    if (cart?.shippingAddress !== null) {
      return true
    }
    return false
  }, [cart?.shippingAddress])

  const isPaymentMethodValid = useMemo(() => {
    if (cart?.paymentMethod !== null) {
      return true
    }
    return false
  }, [cart?.paymentMethod])

  return (
    <CheckoutContext.Provider
      value={{
        isAddressValid,
        addressSelected,
        setAddressSelected,

        isPaymentMethodValid,
        paymentMethodSelected,
        setPaymentMethodSelected,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  )
}

export const useCheckout = () => {
  return useContext(CheckoutContext)
}

import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from "react"
import { PaymentMethod } from "../store/use-checkout-store"

export interface CheckoutContextProps {
  isAddressValid: boolean
  addressSelected: string | null

  setAddressSelected: (addressId: string) => void
  isPaymentMethodValid: boolean
  paymentMethodSelected: PaymentMethod | null
  setPaymentMethodSelected: (paymentMethod: PaymentMethod | null) => void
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

  const [paymentMethodSelected, setPaymentMethodSelected] =
    useState<PaymentMethod | null>(cart?.paymentMethod || null)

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

import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PaymentMethod } from "../store/use-checkout-store";

export interface CheckoutContextProps {
  isAddressValid: boolean;
  addressSelected: string | null;

  setAddressSelected: (addressId: string) => void;
  isPaymentMethodValid: boolean;
  paymentMethodSelected: PaymentMethod | null;
  setPaymentMethodSelected: (paymentMethod: PaymentMethod | null) => void;
}

export const CheckoutContext = createContext<CheckoutContextProps>({
  isAddressValid: false,
  addressSelected: null,
  setAddressSelected: () => {},
  isPaymentMethodValid: false,
  paymentMethodSelected: null,
  setPaymentMethodSelected: () => {},
});

interface CheckoutProviderProps {
  children: ReactNode;
}

export const CheckoutProvider: FC<CheckoutProviderProps> = ({ children }) => {
  const { cart } = useCartManager();

  const [addressSelected, setAddressSelected] = useState<string | null>(
    cart?.shippingAddressId || null
  );

  const [paymentMethodSelected, setPaymentMethodSelected] =
    useState<PaymentMethod | null>(cart?.paymentMethod || null);

  // Sync payment method state with cart whenever cart changes
  useEffect(() => {
    if (cart?.paymentMethod !== undefined) {
      console.log(
        "[CheckoutProvider] Syncing payment method from cart:",
        cart.paymentMethod
      );
      setPaymentMethodSelected(cart.paymentMethod);
    }
  }, [cart?.paymentMethod]);

  // Sync address state with cart whenever cart changes
  useEffect(() => {
    if (cart?.shippingAddressId !== undefined) {
      console.log(
        "[CheckoutProvider] Syncing address from cart:",
        cart.shippingAddressId
      );
      setAddressSelected(cart.shippingAddressId);
    }
  }, [cart?.shippingAddressId]);

  const isAddressValid = useMemo(() => {
    if (cart?.shippingAddress !== null) {
      return true;
    }
    return false;
  }, [cart?.shippingAddress]);

  const isPaymentMethodValid = useMemo(() => {
    // If cart total is 0, payment method is not required
    if ((cart?.total ?? 0) === 0) {
      return true;
    }
    // Otherwise, payment method is required
    if (cart?.paymentMethod !== null) {
      return true;
    }
    return false;
  }, [cart?.paymentMethod, cart?.total]);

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
  );
};

export const useCheckout = () => {
  return useContext(CheckoutContext);
};

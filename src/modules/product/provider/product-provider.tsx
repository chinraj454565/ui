import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import { createContext, useContext, useState, type FC } from "react"

type ProductContextType = {
  product: PricedProduct | null
  setProduct: (product: PricedProduct) => void
}

const ProductContext = createContext<ProductContextType>({
  product: null,
  setProduct: (product: PricedProduct) => {},
})

interface ProductProviderProps {
  children: React.ReactNode
  product: PricedProduct | null
}

const ProductProvider: FC<ProductProviderProps> = ({ children, product }) => {
  const [pricedProduct, setPricedProduct] = useState<PricedProduct | null>(
    product
  )

  return (
    <ProductContext.Provider
      value={{ product: pricedProduct, setProduct: setPricedProduct }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export const useProduct = () => {
  const context = useContext(ProductContext)

  if (!context) {
    throw new Error("useProduct must be used within a ProductProvider")
  }

  return context
}

export default ProductProvider

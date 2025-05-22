// import { useColorMode } from "@/modules/common/hooks/useColorMode"
import { cn } from "@/libs/cn"
import { useCart } from "@/modules/cart/providers/CartProvider"
import { useMediaQuery } from "@mantine/hooks"
import { usePathname } from "next/navigation"
import type { FC } from "react"
import { ToastContainer } from "react-toastify"

interface ToasterProps {}

// 115px

const Toaster: FC<ToasterProps> = () => {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const pathname = usePathname()
  const { cart } = useCart()

  // const [colorMode] = useColorMode()
  return (
    <ToastContainer
      className={cn({
        "!z-50": isMobile,
      })}
      position={isMobile ? "bottom-center" : "bottom-right"}
      toastClassName={cn({
        "!bottom-[63px] !z-50": isMobile,
        "!bottom-[115px]": isMobile && pathname?.match(/^\/product\/.*$/),
        "!bottom-[160px]":
          isMobile &&
          pathname === "/cart" &&
          cart?.totalItems &&
          cart.totalItems > 0,
      })}
      theme={"light"}
    />
  )
}

export default Toaster

import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { ICart } from "@/modules/types/cart"
import { Button, Card, Divider } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useMemo, type FC } from "react"
import { PiInfoLight } from "react-icons/pi"
import { toast } from "react-toastify"
import ShippingHandling from "../models/shipping-handling"
import { useCartStockStatus } from "../queries/use-cart-stock-status"
import { calculateFinalPrice } from "../utils"

interface CostSummaryProps {
  cart: ICart
}

const paymentMethods = [
  {
    name: "Visa",
    icon: "/payments/ccavenue.png",
  },
]

const CostSummary: FC<CostSummaryProps> = ({ cart }) => {
  const [
    shippingDetailsOpen,
    { toggle: toggleShippingDetails, close: closeShippingDetails },
  ] = useDisclosure()

  const { data: stockStatus, isLoading: stockStatusLoading } =
    useCartStockStatus({ cartId: cart.id })

  const { customer } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const { subtotal, shippingTotal, discountTotal, taxTotal, total } = cart ?? {}

  const { data: showRewardPoint, isLoading: isRewartPointLoading } = useSetting(
    {
      key: "reward_product_purchase_reward_amount",
    }
  )

  const rewardPercent = Number(showRewardPoint?.data?.data?.value) || 0
  const rewardPoint = useMemo(() => {
    if (!cart?.subtotal) return 0
    return (cart.subtotal / 100) * rewardPercent
  }, [cart?.subtotal, rewardPercent])

  const router = useRouter()

  const handleCheckout = () => {
    if (customer?.id) {
      if (cart?.lineItems.length <= 0) {
        toast.error("Please add items to basket")
        // router.push('/checkout');
      } else {
        router.push("/checkout")
      }
    } else {
      setCurrentView("sign-in-email")
    }
  }

  return (
    <>
      <Card className='shadow-card w-full'>
        <ShippingHandling
          opened={shippingDetailsOpen}
          onClose={closeShippingDetails}
        />
        <div className='w-full gap-2'>
          <table className='w-full'>
            <tr>
              <td className='text-left text-sm'>Subtotal</td>
              <td className='text-right text-sm'>
                {calculateFinalPrice({ d: [subtotal], s: 0, e: 0 })}
              </td>
            </tr>
            <tr>
              <td className='text-left text-sm'>
                <button
                  className='flex items-center gap-2'
                  onClick={toggleShippingDetails}
                >
                  <span>Shipping & Handling</span>
                  <PiInfoLight size='18' />
                </button>
              </td>
              <td className='text-right text-sm'>
                {shippingTotal === 0 ? (
                  <span className='text-red-500'>FREE</span>
                ) : (
                  calculateFinalPrice({ d: [shippingTotal], s: 0, e: 0 })
                )}
              </td>
            </tr>
            {discountTotal > 0 && (
              <tr>
                <td className='text-left text-sm'>Discount</td>
                <td className='text-right text-sm text-red-500'>
                  -{calculateFinalPrice({ d: [discountTotal], s: 0, e: 0 })}
                </td>
              </tr>
            )}
          </table>
        </div>
        <Divider className='mt-4 mb-3' />
        <table className='w-full'>
          <tr>
            <td className='text-left font-bold'>Estimated Total</td>
            <td className='text-right font-bold'>
              {calculateFinalPrice({ d: [total], s: 0, e: 0 })}
            </td>
          </tr>
        </table>
        <p className='text-xs text-gray-500 mt-2'>
          Prices inclusive of all taxes & shipping
        </p>
        <Button
          disabled={
            cart?.lineItems.length <= 0 ||
            !stockStatus?.data?.data?.status?.status
          }
          onClick={handleCheckout}
          className='mt-4 hidden md:block w-full'
          radius='xl'
        >
          {stockStatusLoading
            ? "Checking stock..."
            : stockStatus?.data?.data?.status?.status === false
            ? "Sold out"
            : "Checkout"}
        </Button>
        {cart?.lineItems.length > 0 && (
          <div className='text-center mt-4'>
            <span className='text-md text-[rgb(0,199,82)] '>
              Earn {isRewartPointLoading ? 0 : Math.floor(rewardPoint)} reward
              points on this purchase (₹
              {isRewartPointLoading ? 0 : Math.floor(rewardPoint / 10)})
            </span>
          </div>
        )}

        <Divider className='mt-4 mb-3' />

        <div>
          <p className='text-xs text-gray-500'>Secure payment provided by</p>
          <div className='grid grid-cols-[repeat(5,50px)] mt-1 gap-[4px_2px]'>
            {paymentMethods.map((method) => (
              <Image
                src={method.icon}
                alt={method.name}
                className='w-full h-full object-contain'
                width={50}
                height={50}
                key={method.name}
              />
            ))}
          </div>
          <p className='text-xs text-gray-500 mt-2'>
            *Some payment methods may not be available at certain times.
          </p>
        </div>

        <div className='fixed bottom-16 left-0 shadow-card z-[200] px-5 py-2 bg-white w-full md:hidden'>
          <table className='w-full'>
            <tr>
              <td className='text-left font-bold'>Estimated Total</td>
              <td className='text-right font-bold'>
                {calculateFinalPrice({ d: [total], s: 0, e: 0 })}
              </td>
            </tr>
          </table>
          {/* <Button
            disabled={cart?.lineItems.length <= 0}
            onClick={handleCheckout}
            className='w-full'
            radius='xl'
          >
            Checkout
          </Button> */}
          <Button
            disabled={
              cart?.lineItems.length <= 0 ||
              !stockStatus?.data?.data?.status?.status
            }
            onClick={handleCheckout}
            className='mt-4 block md:hidden w-full'
            radius='xl'
          >
            {stockStatusLoading
              ? "Checking stock..."
              : stockStatus?.data?.data?.status?.status === false
              ? "Sold out"
              : "Checkout"}
          </Button>
        </div>
      </Card>
    </>
  )
}

export default CostSummary

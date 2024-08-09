import { Button, Card, Divider } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { PiInfoLight } from "react-icons/pi"
import ShippingHandling from "../models/shipping-handling"

interface CostSummaryProps {}

const paymentMethods = [
  {
    name: "BeautyBarn",
    icon: "/logo.png",
  },
  {
    name: "Visa",
    icon: "/payments/visa.svg",
  },
  {
    name: "Mastercard",
    icon: "/payments/mastercard.svg",
  },
  {
    name: "American Express",
    icon: "/payments/americanExpress.svg",
  },
  {
    name: "Discover",
    icon: "/payments/discover.svg",
  },
  {
    name: "PayPal",
    icon: "/payments/paypal.svg",
  },
  {
    name: "Klarna",
    icon: "/payments/klarna.svg",
  },
  {
    name: "Afterpay",
    icon: "/payments/afterpay.svg",
  },
]

const CostSummary: FC<CostSummaryProps> = () => {
  const [
    shippingDetailsOpen,
    { toggle: toggleShippingDetails, close: closeShippingDetails },
  ] = useDisclosure()
  return (
    <Card className='shadow-card w-full'>
      <ShippingHandling
        opened={shippingDetailsOpen}
        onClose={closeShippingDetails}
      />
      <div className='w-full gap-2'>
        <table className='w-full'>
          <tr>
            <td className='text-left text-sm'>Subtotal</td>
            <td className='text-right text-sm'>₹172</td>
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
              <span className='text-red-500'>FREE</span>
            </td>
          </tr>
          <tr>
            <td className='text-left text-sm'>
              <button className='flex items-center gap-2'>
                <span>Estimated Tax</span>

                <PiInfoLight size='18' />
              </button>
            </td>
            <td className='text-right text-sm'>TBD</td>
          </tr>
        </table>
      </div>
      <Divider className='mt-4 mb-3' />
      <table className='w-full'>
        <tr>
          <td className='text-left  font-bold'>Estimated Total</td>
          <td className='text-right font-bold'>₹172</td>
        </tr>
      </table>
      <p className='text-xs text-gray-500 mt-2'>
        Shipping and taxes calculated during checkout.
      </p>
      <Button
        component={Link}
        href='/checkout'
        className='mt-4 hidden md:block w-full'
        radius='xl'
      >
        {" "}
        Checkout
      </Button>

      <Divider className='mt-6 mb-3' />

      <div>
        <p className='text-xs text-gray-500'>Supported Payment Methods</p>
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
          *Some payment methods may not be available for certain items or
          fulfillment methods.
        </p>
      </div>

      <div className='fixed bottom-16 left-0 shadow-card z-[10] px-5 py-2 bg-white w-full md:hidden'>
        <table className='w-full'>
          <tr>
            <td className='text-left  font-bold'>Estimated Total</td>
            <td className='text-right font-bold'>₹172</td>
          </tr>
        </table>
        <Button
          component={Link}
          href='/checkout'
          className='w-full'
          radius='xl'
        >
          {" "}
          Checkout
        </Button>
      </div>
    </Card>
  )
}

export default CostSummary

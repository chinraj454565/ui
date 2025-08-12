// "use client"
// import { useAuthModalStore } from "@/modules/auth/store"
// import { Alert, Button, Card, Loader } from "@mantine/core"
// import { useDisclosure } from "@mantine/hooks"
// import { type FC, useEffect, useState } from "react"
// import { PiInfoLight, PiPackageThin, PiX } from "react-icons/pi"
// import Link from "next/link"

// import SignedOut from "@/modules/auth/components/signed-out"
// import { ICart } from "@/modules/types/cart"
// import CostSummary from "../components/cost-summary"
// import StandardCart from "../components/standard-cart"
// import DiscountForm from "../forms/discount-form"
// import FreeReturnsModal from "../models/free-returns-modal"
// import { useCart } from "../providers/CartProvider"
// import { kyApi } from "@/api/ky-api"
// import { useStoreSetting } from "@/providers/store-setting-provider"

// interface CartTemplateProps {
//   paymentFailed?: string
// }

// const CartTemplate: FC<CartTemplateProps> = ({ paymentFailed }) => {
//   const { setCurrentView } = useAuthModalStore()
//   const [
//     freeReturnsModalOpened,
//     { close: closeFreeReturnsModal, open: openFreeReturnsModal },
//   ] = useDisclosure(false)

//   const { cart, isLoading } = useCart()
//   const items = cart?.lineItems

//   const { title } = useStoreSetting()

//   if (isLoading && !cart) return <Loader />

//   return (
//     <>
//       <FreeReturnsModal
//         opened={freeReturnsModalOpened}
//         onClose={closeFreeReturnsModal}
//       />

//       {paymentFailed && (
//         <div className='bg-red-100 border mb-5 border-red-500 text-red-500 p-3 pr-10 rounded-md relative'>
//           <Link
//             href='/cart'
//             className='absolute top-3 right-3 hover:bg-red-200 rounded-full p-1.5 transition-all duration-200 hover:scale-110 flex items-center justify-center'
//             title='Close'
//           >
//             <PiX className='w-4 h-4' />
//           </Link>
//           There was an error processing your payment. The failed items are added
//           to the cart.
//         </div>
//       )}

//       <div className='grid xl:grid-cols-[1fr_400px] gap-10'>
//         <div className='flex flex-col gap-6 mb-5'>
//           <h1 className='md:text-2xl text-xl font-bold'>
//             {title} Shipping and Delivery Basket ({items?.length})
//           </h1>

//           <div className='flex flex-col gap-2'>
//             <SignedOut>
//               <div className='bg-secondary flex items-center justify-between py-3 px-4'>
//                 <p className='text-sm'>
//                   Enjoy {title} rewards on all your purchases
//                 </p>
//                 <Button
//                   color='primary'
//                   onClick={() => setCurrentView("sign-in-email")}
//                   radius='xl'
//                   size='sm'
//                   className='w-[100px] text-sm'
//                 >
//                   Sign In
//                 </Button>
//               </div>
//             </SignedOut>
//             <div className='bg-secondary flex items-center gap-2 py-3 px-4'>
//               <PiPackageThin className='w-6 h-6' />
//               <p className='text-sm'>Free returns on all purchases*</p>
//               <button onClick={openFreeReturnsModal}>
//                 <PiInfoLight className='w-6 h-6' />
//               </button>
//             </div>
//           </div>

//           <StandardCart cart={cart} />
//         </div>

//         <div className='xl:flex flex-col hidden gap-6 mb-5'>
//           <CostSummary cart={cart as ICart} />
//           <Card withBorder className='space-y-2'>
//             <DiscountForm />
//           </Card>
//         </div>
//       </div>

//       <div className='xl:hidden flex-col flex gap-6 mb-5'>
//         <CostSummary cart={cart as ICart} />
//         <Card withBorder className='space-y-2'>
//           <DiscountForm />
//         </Card>
//       </div>
//     </>
//   )
// }

// export default CartTemplate

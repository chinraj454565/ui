"use client"
import { cn } from "@/libs/cn"
import { formatPrice } from "@/libs/util"
import { getPaymentMethod } from "@/modules/core/lib/payment"
import useOrder from "@/modules/order-success/queries/use-order"
import { OrderStatus, PaymentStatus } from "@/modules/types/order"
import {
  Anchor,
  Badge,
  Breadcrumbs,
  Card,
  Divider,
  Skeleton,
  Table,
  TableTbody,
  TableTd,
  TableTr,
} from "@mantine/core"
import dayjs from "dayjs"
import { notFound } from "next/navigation"
import type { FC } from "react"
import OrderCard from "../components/order-card"
import OrderCardLoading from "../components/order-card-loading"

interface OrderSingleTemplateProps {
  id: string
}

const items = [
  {
    title: "Your Account",
    href: "/account/info",
  },
  {
    title: "Orders",
    href: "/account/orders",
  },
  {
    title: "Order Details",
  },
]

const OrderSingleTemplate: FC<OrderSingleTemplateProps> = ({ id }) => {
  const { data, isLoading } = useOrder(id)
  if (isLoading) {
    return (
      <>
        <Skeleton className='w-full h-[56px] my-5' />
        <OrderCardLoading />
      </>
    )
  }
  if (data?.data?.data) {
    const order = data?.data?.data
    return (
      <div>
        <Breadcrumbs className='my-5'>
          {items.map((item) => (
            <Anchor
              className={cn({
                "text-gray-500": !item.href,
              })}
              key={item.title}
              href={item.href}
            >
              {item.title}
            </Anchor>
          ))}
        </Breadcrumbs>
        <h1 className='text-2xl font-bold mb-3'>Order Details</h1>
        <div className='flex flex-col md:flex-row md:items-center gap-2 mb-2'>
          <p className='text-sm text-gray-600'>
            Ordered on{" "}
            {dayjs(data?.data?.data?.createdAt).format("DD MMMM YYYY")}
          </p>
          <Divider className='hidden md:block' orientation='vertical' />
          <p className='text-sm text-gray-600'>
            Order # {data?.data?.data?.id}
          </p>
        </div>
        <Card withBorder mb='md'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-[1fr_350px]'>
            <div className='flex flex-col md:flex-row w-full gap-2'>
              <div className='lg:w-[200px]'>
                <h3 className='font-semibold mb-2'>Shipping Address</h3>
                <p>{data?.data?.data?.shippingAddress?.firstName}</p>
                <p>{data?.data?.data?.shippingAddress?.street}</p>
                <p>
                  {data?.data?.data?.shippingAddress?.city},{" "}
                  {data?.data?.data?.shippingAddress?.state}{" "}
                  {data?.data?.data?.shippingAddress?.zipCode}
                </p>
                <p>{data?.data?.data?.shippingAddress?.countryCode}</p>
              </div>
              <div>
                <h3 className='font-semibold mb-2'>Payment Methods</h3>
                <p>{getPaymentMethod(data?.data?.data?.payments?.method)}</p>
                <Badge
                  variant='light'
                  color={
                    order.status === OrderStatus.CANCELLED
                      ? "red"
                      : order.payments?.method === "cashOnDelivery"
                        ? "yellow"
                        : order.payments?.status === PaymentStatus.PAID
                          ? "green"
                          : order.payments?.status === PaymentStatus.PENDING
                            ? "yellow"
                            : order.payments?.status === PaymentStatus.FAILED
                              ? "red"
                              : order.payments?.status ===
                                  PaymentStatus.REFUNDED
                                ? "blue"
                                : "gray"
                  }
                >
                  {order.status === OrderStatus.CANCELLED
                    ? "Cancelled"
                    : order.payments?.method === "cashOnDelivery"
                      ? "COD"
                      : order.payments?.status === PaymentStatus.PAID
                        ? "Paid"
                        : order.payments?.status === PaymentStatus.PENDING
                          ? "Payment Pending"
                          : order.payments?.status === PaymentStatus.FAILED
                            ? "Payment Failed"
                            : order.payments?.status === PaymentStatus.REFUNDED
                              ? "Refunded"
                              : "Unknown Status"}
                </Badge>
              </div>
            </div>
            <Card
              p={0}
              classNames={{
                root: "p-0",
              }}
            >
              <p className='text-lg font-medium mb-4'>Order Summary</p>
              <Table>
                <TableTbody>
                  <TableTr>
                    <TableTd>Items Subtotal</TableTd>
                    <TableTd className='text-right'>
                      {formatPrice(order?.subTotal || 0)}
                    </TableTd>
                  </TableTr>
                  <TableTr>
                    <TableTd>Shipping</TableTd>
                    <TableTd className='text-right'>
                      {order?.shippingTotal
                        ? formatPrice(order.shippingTotal)
                        : "FREE"}
                    </TableTd>
                  </TableTr>
                  {order?.discountTotal && order.discountTotal > 0 ? (
                    <TableTr>
                      <TableTd>Discount</TableTd>
                      <TableTd className='text-right text-red-500'>
                        -
                        {formatPrice(
                          order.discountTotal -
                            (order?.metadata?.rewardPointValue || 0)
                        )}
                      </TableTd>
                    </TableTr>
                  ) : (
                    ""
                  )}
                  {order?.metadata?.appliedRewardPoints &&
                  order.metadata.appliedRewardPoints > 0 ? (
                    <TableTr>
                      <TableTd>
                        Reward Points ({order.metadata.appliedRewardPoints})
                      </TableTd>
                      <TableTd className='text-right text-red-500'>
                        -
                        {order.metadata.rewardPointValue
                          ? formatPrice(order.metadata.rewardPointValue)
                          : ""}
                      </TableTd>
                    </TableTr>
                  ) : (
                    ""
                  )}
                  <TableTr>
                    <TableTd>Tax</TableTd>
                    <TableTd className='text-right'>
                      {formatPrice(order?.taxTotal || 0)}
                    </TableTd>
                  </TableTr>
                  <TableTr>
                    <TableTd className='font-bold'>Order Total</TableTd>
                    <TableTd className='text-right font-bold'>
                      {order?.total ? formatPrice(order.total) : formatPrice(0)}
                    </TableTd>
                  </TableTr>
                </TableTbody>
              </Table>
            </Card>
          </div>
        </Card>
        <OrderCard single order={data?.data?.data} key={data?.data?.data?.id} />
      </div>
    )
  }

  return notFound()
}

export default OrderSingleTemplate

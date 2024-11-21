"use client"

import ProductImage from "@/modules/product/components/product-image"
import {
  Button,
  Card,
  Divider,
  Indicator,
  Table,
  TableTbody,
  TableTd,
  TableTr,
} from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaChevronRight } from "react-icons/fa"
import { GoCheckCircle } from "react-icons/go"
import useOrder from "../queries/use-order"

interface OrderSuccessTemplateProps {
  id: string
}

const OrderSuccessTemplate: FC<OrderSuccessTemplateProps> = ({ id }) => {
  const { data: orderRes, isLoading } = useOrder(id)
  if (isLoading) return <div className='container mx-auto'>Loading...</div>

  const order = orderRes?.data?.data

  const formatPrice = (amount: number) => {
    if (amount < 1) return "0"
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <>
      <div className='container'>
        <div className='bg-secondary p-4 rounded-md'>
          <div className='bg-white rounded-md p-4'>
            <div className='grid md:grid-cols-[1fr_400px] grid-cols-1 gap-4'>
              <div className=''>
                <div className='flex flex-col gap-2'>
                  <div className='flex gap-2 items-center'>
                    <GoCheckCircle className='text-3xl bg-green-600 text-white drop-shadow-xl rounded-full' />
                    <p className='text-lg font-medium text-green-600'>
                      Order Placed, Thank You
                    </p>
                  </div>
                  <div className='space-y-1'>
                    <p className='text-xs font-medium'>
                      Confirmation will be sent to your email: {order?.email}
                    </p>
                    <p className='text-xs font-medium'>Order ID: {order?.id}</p>
                    <p className='text-xs font-medium'>
                      Order Date:{" "}
                      {order?.createdAt
                        ? new Date(order?.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            }
                          )
                        : ""}
                    </p>
                  </div>

                  {/* Shipping Information */}
                  <Card withBorder className='mt-4'>
                    <h3 className='text-sm font-semibold mb-2'>
                      Shipping Details
                    </h3>
                    <div className='text-xs space-y-1'>
                      <p className='font-medium'>
                        {order?.shippingAddress?.firstName}{" "}
                        {order?.shippingAddress?.lastName}
                      </p>
                      <p>{order?.shippingAddress?.street}</p>
                      <p>
                        {order?.shippingAddress?.city},{" "}
                        {order?.shippingAddress?.state}{" "}
                        {order?.shippingAddress?.zipCode}
                      </p>
                      <p>{order?.shippingAddress?.phone}</p>
                    </div>
                  </Card>

                  {/* Payment Information */}
                  <Card withBorder>
                    <h3 className='text-sm font-semibold mb-2'>
                      Payment Information
                    </h3>
                    <div className='text-xs space-y-1'>
                      <p>
                        Method:{" "}
                        {order?.payments?.method === "cashOnDelivery"
                          ? "Cash on Delivery"
                          : "Card"}
                      </p>
                    </div>
                  </Card>

                  <Divider />

                  {/* Order Items */}
                  <div className=''>
                    <h3 className='text-sm font-semibold mb-2'>Order Items</h3>
                    {order?.orderItems?.map((item) => (
                      <Card withBorder key={item.id} className='w-full mb-2'>
                        <div className='flex gap-4 items-center'>
                          <Indicator
                            label={item.quantity}
                            size={16}
                            color='gray'
                          >
                            <ProductImage
                              className='object-cover w-14 h-14'
                              product={item.product}
                              width={50}
                              height={50}
                            />
                          </Indicator>
                          <div className='flex-1'>
                            <div className='flex justify-between items-start'>
                              <div>
                                <p className='text-sm font-medium'>
                                  {item.product?.title}
                                </p>
                                <p className='text-xs text-gray-600'>
                                  {item.productVariant?.title}
                                </p>
                                <p className='text-xs'>Qty: {item.quantity}</p>
                              </div>
                              <p className='text-sm font-medium'>
                                {formatPrice(item.unitPrice * item.quantity)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <Card withBorder>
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
                              Reward Points (
                              {order.metadata.appliedRewardPoints})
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
                            {order?.total
                              ? formatPrice(order.total)
                              : formatPrice(0)}
                          </TableTd>
                        </TableTr>
                      </TableTbody>
                    </Table>
                  </Card>

                  <div className='mt-3'>
                    <Button
                      px='0'
                      component={Link}
                      href='/'
                      size='compact-xs'
                      variant='subtle'
                      rightSection={<FaChevronRight size='10' />}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              </div>
              <div className='flex justify-center items-center md:w-[400px] h-[300px]'>
                <Image
                  src='/wheel.png'
                  className='w-full h-full object-cover'
                  alt='review'
                  quality={100}
                  width={400}
                  height={300}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OrderSuccessTemplate

"use client"

import Rupee from "@/modules/common/components/rupee"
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
  return (
    <>
      <div className='container'>
        <div className='bg-secondary p-4 rounded-md'>
          <div className='bg-white rounded-md p-4'>
            <div className='grid md:grid-cols-[1fr_400px] gap-4'>
              <div className=''>
                <div className='flex flex-col gap-2'>
                  <div className='flex gap-2 items-center'>
                    <GoCheckCircle className='text-3xl bg-green-600 text-white drop-shadow-xl rounded-full' />
                    <p className='text-lg  font-medium text-green-600'>
                      Order Placed, Thank You
                    </p>
                  </div>
                  <p className='text-xs font-medium'>
                    Confirmation will be sent to your email.
                  </p>
                  <p className='text-xs font-medium'>Order ID: {order?.id}</p>
                  <p className='text-xs font-medium'>
                    Order Date:{" "}
                    {order?.createdAt
                      ? new Date(order?.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                  <p className='text-xs font-medium'>
                    Shipping to {order?.shippingAddress?.firstName}{" "}
                    {order?.shippingAddress?.lastName},{" "}
                    {order?.shippingAddress?.city},{" "}
                    {order?.shippingAddress?.countryCode},{" "}
                    {order?.shippingAddress?.zipCode},{" "}
                    {order?.shippingAddress?.street}
                    {order?.shippingAddress?.state}
                  </p>
                  <Divider />
                  <div className='justify-between'>
                    {/* <div className='flex flex-col gap-1'>
                      <p className='text-sm font-bold'>Sunday, 4 Feb</p>
                      <p className='text-xs'>Delivery Date</p>
                    </div> */}
                    <div className=''>
                      {order?.orderItems?.map((item) => (
                        <Card withBorder key={item.id} className='w-full'>
                          <div>
                            <div className='flex gap-2'>
                              <Indicator
                                label={item.quantity}
                                size={16}
                                // offset={7
                                color='gray'
                              >
                                <ProductImage
                                  className='object-cover w-14 h-14'
                                  product={item.product}
                                  width={50}
                                  height={50}
                                />
                              </Indicator>
                              <div className='flex flex-col justify-between'>
                                <div>
                                  <p className='text-xs font-medium'>
                                    {item.product?.title}
                                  </p>
                                  <p className='text-xs'>
                                    {item.productVariant?.title}
                                  </p>
                                </div>

                                <p className='text-xs'>x {item.quantity}</p>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                  <Card withBorder>
                    <p className='text-lg font-medium'>Order Summary</p>
                    <Table>
                      <TableTbody>
                        <TableTr>
                          <TableTd>Subtotal</TableTd>
                          <TableTd>
                            <Rupee value={order?.subTotal} />
                          </TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTd>Discount</TableTd>
                          <TableTd>
                            <Rupee value={order?.discountTotal} />
                          </TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTd>Total</TableTd>
                          <TableTd>
                            <Rupee value={order?.total} />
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
              <div className='flex justify-center items-center w-[400px] h-[300px]'>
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

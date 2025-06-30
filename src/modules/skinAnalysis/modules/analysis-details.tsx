"use client"

import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import OImage from "@/modules/common/components/o-image"
import { ISkinAnalysisInfo } from "@/modules/types/skinAnalysis"
import { Badge, Button, Progress, Tabs, Skeleton } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { HiShoppingCart } from "react-icons/hi2"
import { toast } from "react-toastify"
import RecommandedProductCart from "./recommanded-poduct-card"
import { useCartManager } from "../queries/use-cart-manager"

import { useStoreSetting } from "@/providers/store-setting-provider"

interface AnalysisResultsProps {
  results: ISkinAnalysisInfo
  onNewAnalysis: () => void
}

export default function AnalysisResults({
  results,
  onNewAnalysis,
}: AnalysisResultsProps) {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const { addItemToCart, addAllItemToCart, cart } = useCartManager()
  const [activeTab, setActiveTab] = useState<string | null>("original")
  const [loadingProducts, setLoadingProducts] = useState<Set<string>>(new Set())
  const [addingAllProducts, setAddingAllProducts] = useState(false)
 const { title } = useStoreSetting()

  const isProductOutOfStock = (product: any): boolean => {
    return false
  }

  const handleAddAllToCart = async () => {
    const uniqueMap = new Map()

    results.recommendations.forEach((item) => {
      if (!isProductOutOfStock(item) && !uniqueMap.has(item.variant.id)) {
        uniqueMap.set(item.variant.id, item)
      }
    })

    const uniqueProducts = Array.from(uniqueMap.values())

    setAddingAllProducts(true)

    let successCount = 0
    let failureCount = 0

    for (const product of uniqueProducts) {
      try {
        await addAllItemToCart(product.variant.id, product.product.id, 1)
        successCount++
      } catch (error) {
        failureCount++
        console.error(`Failed to add ${product.product.title}`, error)
      }

      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    setAddingAllProducts(false)
    successCount > 0 && toast.success(`${successCount} products added to cart.`)
  }

  const getConditionColor = (
    value: number
  ): "gray" | "red" | "yellow" | "green" => {
    if (value === 0) return "gray"
    if (value <= 35) return "red"
    if (value <= 70) return "yellow"
    return "green"
  }

  const router = useRouter()

  const handleNewAnalysis = () => {
    router.push("/skin-analysis")
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/10 via-white to-primary/5'>
      <div className='container py-12'>
        <div className='w-full max-w-6xl mx-auto space-y-8'>
          <div className='text-center space-y-2'>
            <h1 className='text-3xl font-bold text-gray-800'>
              🔬 {title} Skin Analysis
            </h1>
            <p className='text-gray-600'>
              Advanced dermatological assessment powered by SuperLabs
            </p>
          </div>

          <div className='bg-white rounded-2xl shadow-lg p-8'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-2xl font-semibold text-gray-800'>
                Your Skin Analysis Results
              </h2>
              <Button
                variant='outline'
                color='primary'
                radius='xl'
                onClick={handleNewAnalysis}
              >
                New Analysis
              </Button>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
              <div className='space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                  Skin Information
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Skin Type:</span>
                    <span className='font-medium'>{results.skinType}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Skin Tone:</span>
                    <span className='font-medium'>{results.skinTone}</span>
                  </div>
                </div>
              </div>

              <div className='space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                  Age Analysis
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Perceived Age:</span>
                    <span className='font-medium text-primary'>
                      {results.perceivedAge} years
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Eye Age:</span>
                    <span className='font-medium text-primary'>
                      {results.eyeAge} years
                    </span>
                  </div>
                </div>
              </div>

              <div className='space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                  Overall Assessment
                </h3>
                <div className='text-center'>
                  <div
                    className={`text-3xl font-bold text-gray-600 capitalize`}
                  >
                    {results.overallAssessment}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-white rounded-2xl shadow-lg p-6'>
            <h3 className='text-xl font-semibold text-gray-700 mb-6'>
              Visual Analysis Results
            </h3>

            <Tabs value={activeTab} onChange={setActiveTab} className='w-full'>
              <Tabs.List className='grid grid-cols-3 lg:grid-cols-9 gap-1 mb-6'>
                <Tabs.Tab value='original' className='text-xs'>
                  Original
                </Tabs.Tab>
                {results.properties.map((prop) => (
                  <Tabs.Tab
                    key={prop.propertyType.toLowerCase()}
                    value={prop.propertyType.toLowerCase()}
                    className='text-xs capitalize'
                  >
                    {prop.propertyType.toLowerCase().replaceAll("_", " ")}
                  </Tabs.Tab>
                ))}
              </Tabs.List>

              <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                <div className='space-y-4'>
                  <Tabs.Panel value='original'>
                    {results.imageUrl && (
                      <div className='relative aspect-square rounded-lg overflow-hidden bg-gray-100'>
                        <Image
                          src={results.imageUrl}
                          alt='Original processed image'
                          fill
                          className='object-cover'
                          unoptimized={true}
                        />
                      </div>
                    )}
                    <p className='text-sm text-gray-600 text-center mt-2'>
                      Original processed image showing the analyzed skin area
                    </p>
                  </Tabs.Panel>

                  {results.properties.map((prop) => (
                    <Tabs.Panel
                      key={prop.id}
                      value={prop.propertyType.toLowerCase()}
                    >
                      <div className='relative aspect-square rounded-lg overflow-hidden bg-gray-100'>
                        <Image
                          src={prop.imageUrl ?? ""}
                          alt={`${prop.propertyType} analysis`}
                          fill
                          className='object-cover'
                          unoptimized={true}
                        />
                      </div>
                      <p className='text-sm text-gray-600 text-center mt-2'>
                        {prop.propertyType
                          .toLowerCase()
                          .replaceAll("_", " ")
                          .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase())}{" "}
                        Analysis Result
                      </p>
                    </Tabs.Panel>
                  ))}
                </div>

                <div className='space-y-4'>
                  <h4 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                    Detailed Conditions Analysis
                  </h4>
                  <div className='space-y-4'>
                    {results.properties.map((prop) => (
                      <div key={prop.id} className='space-y-2'>
                        <div className='flex justify-between items-center'>
                          <span className='capitalize text-gray-700 font-medium'>
                            {prop.propertyType
                              .toLowerCase()
                              .replaceAll("_", " ")}
                          </span>
                          <span className='text-sm font-semibold'>
                            {prop.severity}%
                          </span>
                        </div>
                        <Progress
                          value={prop.severity}
                          color={getConditionColor(prop.severity)}
                          size='md'
                          radius='xl'
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Tabs>
          </div>

          {results.recommendations ? (
            results.recommendations.length > 0 && (
              <div className='bg-white rounded-2xl shadow-lg p-6 space-y-10'>
                <div className='flex items-center justify-between mb-6'>
                  <h3 className='text-xl font-semibold text-gray-700'>
                    Recommendations for you
                  </h3>
                  <Button
                    variant='filled'
                    color='primary'
                    leftSection={<HiShoppingCart />}
                    loading={addingAllProducts}
                    onClick={handleAddAllToCart}
                    disabled={results.recommendations.length === 0}
                  >
                    Add All to Cart
                  </Button>
                </div>

                {results.properties.map((prop) => {
                  const related = results.recommendations.filter(
                    (rec) => rec.problemType === prop.propertyType
                  )

                  if (related.length === 0) return null

                  return (
                    <div key={prop.id}>
                      <h4 className='text-lg font-semibold text-gray-800 mb-4'>
                        {prop.propertyType
                          .toLowerCase()
                          .replaceAll("_", " ")
                          .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase())}
                      </h4>

                      <div className='flex flex-wrap gap-6'>
                        {related.map((recommendation) => (
                          <div
                            key={recommendation.id}
                            className='w-[199px] min-w-[199px] max-w-[199px] py-3 h-auto max-h-[500px] lg:max-h-[450px] flex-shrink-0 '
                          >
                            <RecommandedProductCart
                              product={recommendation.product}
                              variant={recommendation.variant}
                              remarks={recommendation.remarks}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          ) : (
            <div className='bg-white rounded-2xl shadow-lg p-6'>
              <h3 className='text-xl font-semibold text-gray-700 mb-6'>
                Recommendations for you
              </h3>
              <p className='text-sm text-gray-600 text-center mt-2 mb-6'>
                No recommendations found for you
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

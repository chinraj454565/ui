"use client"

import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import OImage from "@/modules/common/components/o-image"
import { ISkinAnalysisInfo } from "@/modules/types/skinAnalysis"
import { Badge, Button, Progress, Tabs } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { HiShoppingCart } from "react-icons/hi2"
import { toast } from "react-toastify"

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

  const { addItemToCart, cart } = useCartManager()
  const [activeTab, setActiveTab] = useState<string | null>("original")
  const [loadingProducts, setLoadingProducts] = useState<Set<string>>(new Set())
  const [addingAllProducts, setAddingAllProducts] = useState(false)

  const isProductOutOfStock = (product: any): boolean => {
    return false
  }

  const handleAddToCart = async (product: any) => {
    if (isProductOutOfStock(product)) {
      toast.error("This product is currently out of stock")
      return
    }
    addItemToCart(product.variant.id, product.product.id, 1)
  }

  const handleAddAllToCart = async () => {
    const availableProducts = results.recommendations.filter(
      (product) => !isProductOutOfStock(product)
    )

    if (availableProducts.length === 0) {
      toast.error("No products are currently available")
      return
    }

    setAddingAllProducts(true)

    availableProducts.forEach(async (product) => {
      addItemToCart(product.variant.id, product.product.id, 1)
      await new Promise((resolve) => setTimeout(resolve, 1000))
    })

    toast.success(`${availableProducts.length} products added to cart`)
    setAddingAllProducts(false)
  }

  const getAssessmentColor = (assessment: string) => {
    switch (assessment.toLowerCase()) {
      case "excellent":
        return "text-green-600"
      case "good":
        return "text-blue-600"
      case "fair":
        return "text-yellow-600"
      case "needs attention":
        return "text-orange-600"
      case "poor":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getConditionColor = (value: number) => {
    if (value <= 30) return "green"
    if (value <= 60) return "yellow"
    return "red"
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
              🔬 BeautyBarn Skin Analysis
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
                  <div className={`text-3xl font-bold text-gray-600`}>
                    {results.status}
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
                    {prop.propertyType.toLowerCase()}
                  </Tabs.Tab>
                ))}
              </Tabs.List>

              <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                {/* Image Display */}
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
                    <p className='text-sm text-gray-600 text-center'>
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
                        {prop.propertyType.charAt(0).toUpperCase() +
                          prop.propertyType.slice(1).toLowerCase()}{" "}
                        analysis result
                      </p>
                    </Tabs.Panel>
                  ))}
                </div>

                {/* Detailed Conditions Analysis */}
                <div className='space-y-4'>
                  <h4 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                    Detailed Conditions Analysis
                  </h4>
                  <div className='space-y-4'>
                    {results.properties.map((prop) => (
                      <div key={prop.id} className='space-y-2'>
                        <div className='flex justify-between items-center'>
                          <span className='capitalize text-gray-700 font-medium'>
                            {prop.propertyType.toLowerCase().replace("_", " ")}
                          </span>
                          <span className='text-sm font-semibold'>
                            {prop.severity * 25}%
                          </span>
                        </div>
                        <Progress
                          value={prop.severity * 25}
                          color={getConditionColor(prop.severity * 25)}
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

          {results.recommendations && (
            <div className='bg-white rounded-2xl shadow-lg p-6'>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-xl font-semibold text-gray-700'>
                  Recommended Skincare Products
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
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {results.recommendations.slice(0, 6).map((recommendation) => (
                  <div
                    key={recommendation.id}
                    className='border rounded-lg p-4 hover:shadow-md transition-shadow'
                  >
                    <div className='relative aspect-square mb-4 rounded-lg overflow-hidden'>
                      <OImage
                        height={500}
                        width={500}
                        src={recommendation.product.thumbnail}
                        alt={recommendation.product.title}
                        className='object-cover'
                      />
                    </div>
                    <h4 className='font-semibold text-gray-800 mb-2 line-clamp-2'>
                      {recommendation.product.title}
                    </h4>
                    <p className='text-sm text-gray-600 mb-3 line-clamp-3'>
                      {/* {recommendation.product.description} */}
                      {recommendation.product.title}
                    </p>
                    <div className='flex items-center justify-between mb-3'>
                      <div className='space-y-1'>
                        <div className='text-lg font-bold text-primary'>
                          ₹{recommendation.variant.price}
                        </div>
                      </div>
                      <div className='text-xs bg-primary/10 text-primary px-2 py-1 rounded-full'>
                        Step {recommendation.priority}
                      </div>
                    </div>
                    <div className='flex gap-2'>
                      <Button
                        variant='filled'
                        color='primary'
                        radius='xl'
                        size='sm'
                        fullWidth
                        leftSection={<HiShoppingCart size={16} />}
                        loading={loadingProducts.has(recommendation.id)}
                        onClick={() => handleAddToCart(recommendation)}
                        disabled={isProductOutOfStock(recommendation)}
                      >
                        {isProductOutOfStock(recommendation)
                          ? "Out of Stock"
                          : "Add to Cart"}
                      </Button>
                      <Link
                        href={`/product/${recommendation.product.handle}`}
                        target='_blank'
                      >
                        <Button
                          variant='outline'
                          color='primary'
                          radius='xl'
                          size='sm'
                          fullWidth
                        >
                          View Product Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

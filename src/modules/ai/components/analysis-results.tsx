"use client"

import { SkinAnalysisResponse } from "@/api/clients/SkinAnalyzerClient"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import OImage from "@/modules/common/components/o-image"
import { useKlaviyo } from "@/modules/common/hooks/use-klaviyo"

import { useStoreSetting } from "@/providers/store-setting-provider"
import { Badge, Button, Progress, Tabs } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { HiShoppingCart } from "react-icons/hi2"
import { toast } from "react-toastify"

interface AnalysisResultsProps {
  results: SkinAnalysisResponse
  onNewAnalysis: () => void
}

interface AIProduct {
  brand: string
  cart_url: string
  description: string
  handle: string
  has_special_price: boolean
  id: string
  image_url: string
  price: number
  price_display: string
  regular_price: number
  relevance_score: number
  special_price: number
  title: string
  variant_id: string
}

export default function AnalysisResults({
  results,
  onNewAnalysis,
}: AnalysisResultsProps) {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
const { title } = useStoreSetting()

  const { addItemToCart, cart } = useCartManager()
  const [activeTab, setActiveTab] = useState<string | null>("original")
  const [loadingProducts, setLoadingProducts] = useState<Set<string>>(new Set())
  const [addingAllProducts, setAddingAllProducts] = useState(false)

  const { trackAddedToCart } = useKlaviyo()

  // Helper function to check if a product variant is out of stock
  const isProductOutOfStock = (product: any): boolean => {
    // Since we don't have variant info from the AI API, we'll assume products are in stock
    // In a real implementation, you'd fetch stock info from your product API
    return false
  }

  // Helper function to handle adding a single product to cart
  const handleAddToCart = async (product: AIProduct) => {
    if (isProductOutOfStock(product)) {
      toast.error("This product is currently out of stock")
      return
    }


    addItemToCart(product.variant_id, product.id, 1)
  }

  // Helper function to handle adding all products to cart
  const handleAddAllToCart = async () => {
    const availableProducts =
      results.product_recommendations.recommendations.filter(
        (product) => !isProductOutOfStock(product)
      )

    if (availableProducts.length === 0) {
      toast.error("No products are currently available")
      return
    }

    setAddingAllProducts(true)

    availableProducts.forEach(async (product) => {
      addItemToCart(product.variant_id, product.id, 1)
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

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/10 via-white to-primary/5'>
      <div className='container py-12'>
        <div className='w-full max-w-6xl mx-auto space-y-8'>
          {/* Header */}
          <div className='text-center space-y-2'>
            <h1 className='text-3xl font-bold text-gray-800'>
              🔬 {title} Skin Analysis AI
            </h1>
            <p className='text-gray-600'>
              Advanced dermatological assessment powered by SuperLabs
            </p>
          </div>

          {/* Main Results Card */}
          <div className='bg-white rounded-2xl shadow-lg p-8'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-2xl font-semibold text-gray-800'>
                Your Skin Analysis Results
              </h2>
              <Button
                variant='outline'
                color='primary'
                radius='xl'
                onClick={onNewAnalysis}
              >
                New Analysis
              </Button>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
              {/* Skin Information */}
              <div className='space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                  Skin Information
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Skin Type:</span>
                    <span className='font-medium'>{results.skin_type}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Skin Tone:</span>
                    <span className='font-medium'>{results.skin_tone}</span>
                  </div>
                </div>
              </div>

              {/* Age Analysis */}
              <div className='space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                  Age Analysis
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Perceived Age:</span>
                    <span className='font-medium text-primary'>
                      {results.perceived_age} years
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Eye Age:</span>
                    <span className='font-medium text-primary'>
                      {results.eye_age} years
                    </span>
                  </div>
                </div>
              </div>

              {/* Overall Assessment */}
              <div className='space-y-4'>
                <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>
                  Overall Assessment
                </h3>
                <div className='text-center'>
                  <div
                    className={`text-3xl font-bold ${getAssessmentColor(
                      results.overall_assessment
                    )}`}
                  >
                    {results.overall_assessment}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Visual Analysis Results */}
          <div className='bg-white rounded-2xl shadow-lg p-6'>
            <h3 className='text-xl font-semibold text-gray-700 mb-6'>
              Visual Analysis Results
            </h3>

            <Tabs value={activeTab} onChange={setActiveTab} className='w-full'>
              <Tabs.List className='grid grid-cols-3 lg:grid-cols-9 gap-1 mb-6'>
                <Tabs.Tab value='original' className='text-xs'>
                  Original
                </Tabs.Tab>
                <Tabs.Tab value='redness' className='text-xs'>
                  Redness
                </Tabs.Tab>
                <Tabs.Tab value='acne' className='text-xs'>
                  Acne
                </Tabs.Tab>
                <Tabs.Tab value='lines' className='text-xs'>
                  Lines
                </Tabs.Tab>
                <Tabs.Tab value='pores' className='text-xs'>
                  Pores
                </Tabs.Tab>
                <Tabs.Tab value='pigmentation' className='text-xs'>
                  Pigmentation
                </Tabs.Tab>
                <Tabs.Tab value='eye_area' className='text-xs'>
                  Eye Area
                </Tabs.Tab>
                <Tabs.Tab value='uniformness' className='text-xs'>
                  Uniformness
                </Tabs.Tab>
                <Tabs.Tab value='combined' className='text-xs'>
                  Combined
                </Tabs.Tab>
              </Tabs.List>

              <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                {/* Image Display */}
                <div className='space-y-4'>
                  <Tabs.Panel value='original'>
                    {results.image_paths.background_removed_image && (
                      <div className='relative aspect-square rounded-lg overflow-hidden bg-gray-100'>
                        <Image
                          src={`${process.env.NEXT_PUBLIC_AI_SKIN_API_URL}${results.image_paths.background_removed_image}`}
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

                  {Object.entries(
                    results.image_paths?.annotated_images || {}
                  ).map(([key, imagePath]) => (
                    <Tabs.Panel key={key} value={key}>
                      <div className='relative aspect-square rounded-lg overflow-hidden bg-gray-100'>
                        <Image
                          src={`${process.env.NEXT_PUBLIC_AI_SKIN_API_URL}${imagePath}`}
                          alt={`${key.replace("_", " ")} analysis`}
                          fill
                          className='object-cover'
                          unoptimized={true}
                        />
                      </div>
                      <p className='text-sm text-gray-600 text-center mt-2'>
                        {key.replace("_", " ").charAt(0).toUpperCase() +
                          key.replace("_", " ").slice(1)}{" "}
                        analysis highlighting detected areas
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
                    {Object.entries(results.conditions).map(
                      ([condition, value]) => (
                        <div key={condition} className='space-y-2'>
                          <div className='flex justify-between items-center'>
                            <span className='capitalize text-gray-700 font-medium'>
                              {condition.replace("_", " ")}
                            </span>
                            <span className='text-sm font-semibold'>
                              {value}%
                            </span>
                          </div>
                          <Progress
                            value={value}
                            color={getConditionColor(value)}
                            size='md'
                            radius='xl'
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </Tabs>
          </div>

          {/* Enhanced Product Recommendations */}
          {results.product_recommendations?.recommendations && (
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
                  disabled={
                    results.product_recommendations.recommendations.length === 0
                  }
                >
                  Add All to Cart
                </Button>
              </div>

              {/* Primary Concerns Display */}
              {results.product_recommendations.primary_concerns && (
                <div className='mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20'>
                  <h4 className='text-sm font-semibold text-gray-700 mb-2'>
                    Primary Skin Concerns Addressed:
                  </h4>
                  <div className='flex flex-wrap gap-2'>
                    {results.product_recommendations.primary_concerns.map(
                      (concern) => (
                        <Badge
                          key={concern}
                          variant='light'
                          color='primary'
                          size='sm'
                          className='capitalize'
                        >
                          {concern.replace("_", " ")}
                        </Badge>
                      )
                    )}
                  </div>
                </div>
              )}

              <p className='text-gray-600 mb-6'>
                Based on your skin analysis, we recommend these products to
                address your specific concerns. Each product has been carefully
                selected based on your skin type (
                {results.product_recommendations.skin_type}) and overall
                assessment ({results.product_recommendations.overall_assessment}
                ).
              </p>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {results.product_recommendations.recommendations
                  .slice(0, 6)
                  .map((product) => (
                    <div
                      key={product.id}
                      className='border rounded-lg p-4 hover:shadow-md transition-shadow'
                    >
                      <div className='relative aspect-square mb-4 rounded-lg overflow-hidden'>
                        <OImage
                          height={500}
                          width={500}
                          src={product.image_url}
                          alt={product.title}
                          className='object-cover'
                        />
                      </div>
                      <h4 className='font-semibold text-gray-800 mb-2 line-clamp-2'>
                        {product.title}
                      </h4>
                      <p className='text-sm text-gray-600 mb-3 line-clamp-3'>
                        {product.description}
                      </p>
                      <div className='flex items-center justify-between mb-3'>
                        <div className='space-y-1'>
                          <div className='text-lg font-bold text-primary'>
                            {product.price_display}
                          </div>
                          {product.brand && (
                            <div className='text-xs text-gray-500'>
                              {product.brand}
                            </div>
                          )}
                        </div>
                        <div className='text-xs bg-primary/10 text-primary px-2 py-1 rounded-full'>
                          {product.relevance_score}% match
                        </div>
                      </div>

                      {/* Enhanced Cart Actions */}
                      <div className='flex gap-2'>
                        <Button
                          variant='filled'
                          color='primary'
                          radius='xl'
                          size='sm'
                          fullWidth
                          leftSection={<HiShoppingCart size={16} />}
                          loading={loadingProducts.has(product.id)}
                          onClick={() => handleAddToCart(product)}
                          disabled={isProductOutOfStock(product)}
                        >
                          {isProductOutOfStock(product)
                            ? "Out of Stock"
                            : "Add to Cart"}
                        </Button>

                        <Link href={product.cart_url} target='_blank'>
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

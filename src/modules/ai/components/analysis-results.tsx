"use client"

import { SkinAnalysisResponse } from "@/api/clients/SkinAnalyzerClient"
import OImage from "@/modules/common/components/o-image"
import { Button, Progress } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"

interface AnalysisResultsProps {
  results: SkinAnalysisResponse
  onNewAnalysis: () => void
}

export default function AnalysisResults({
  results,
  onNewAnalysis,
}: AnalysisResultsProps) {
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
              🔬 BeautyBarn Skin Analysis AI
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

          {/* Visual Analysis Results */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            {/* Image Display */}
            <div className='bg-white rounded-2xl shadow-lg p-6'>
              <h3 className='text-xl font-semibold text-gray-700 mb-4'>
                Visual Analysis Results
              </h3>
              {results.background_removed_image && (
                <div className='relative aspect-square rounded-lg overflow-hidden'>
                  <Image
                    src={results.background_removed_image}
                    alt='Analyzed skin'
                    fill
                    className='object-cover'
                  />
                </div>
              )}
            </div>

            {/* Detailed Conditions Analysis */}
            <div className='bg-white rounded-2xl shadow-lg p-6'>
              <h3 className='text-xl font-semibold text-gray-700 mb-4'>
                Detailed Conditions Analysis
              </h3>
              <div className='space-y-4'>
                {Object.entries(results.conditions).map(
                  ([condition, value]) => (
                    <div key={condition} className='space-y-2'>
                      <div className='flex justify-between items-center'>
                        <span className='capitalize text-gray-700 font-medium'>
                          {condition.replace("_", " ")}
                        </span>
                        <span className='text-sm font-semibold'>{value}%</span>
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

          {/* Product Recommendations */}
          {results.product_recommendations?.recommendations && (
            <div className='bg-white rounded-2xl shadow-lg p-6'>
              <h3 className='text-xl font-semibold text-gray-700 mb-6'>
                Recommended Skincare Products
              </h3>
              <p className='text-gray-600 mb-6'>
                Based on your skin analysis, we recommend these products to
                address your specific concerns.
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
                          height={100}
                          width={100}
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
                      <Link href={product.cart_url} target='_blank'>
                        <Button
                          variant='filled'
                          color='primary'
                          radius='xl'
                          size='sm'
                          fullWidth
                        >
                          View Product
                        </Button>
                      </Link>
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

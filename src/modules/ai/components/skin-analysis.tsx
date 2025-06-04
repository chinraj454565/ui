"use client"

import {
  SkinAnalysisResponse,
  skinAnalyzerClient,
} from "@/api/clients/SkinAnalyzerClient"
import { useState } from "react"
import { toast } from "react-toastify"
import AnalysisResults from "./analysis-results"
import ImageUpload from "./image-upload"

export default function SkinAnalysis() {
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<SkinAnalysisResponse | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleImageSelect = (file: File) => {
    setSelectedFile(file)
  }

  const handleImageClear = () => {
    setSelectedFile(null)
  }

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setIsLoading(true)

    try {
      // Call the AI API directly
      const response = await skinAnalyzerClient.analyze(selectedFile)
      setResults(response.data)
      toast.success("Skin analysis completed successfully!")
    } catch (error) {
      console.error("Analysis error:", error)
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to analyze skin. Please try again."
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewAnalysis = () => {
    setResults(null)
    setSelectedFile(null)
  }

  if (results) {
    return (
      <AnalysisResults results={results} onNewAnalysis={handleNewAnalysis} />
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/20 via-primary/10 to-white'>
      <div className='container py-12'>
        <div className='text-center space-y-6 mb-12'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-800'>
            🔬 BeautyBarn Skin Analysis AI
          </h1>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Advanced dermatological assessment powered by SuperLabs
          </p>
        </div>

        <div className='bg-white rounded-3xl shadow-xl p-8 md:p-12 mx-auto max-w-4xl'>
          <ImageUpload
            onImageSelect={handleImageSelect}
            onAnalyze={handleAnalyze}
            onImageClear={handleImageClear}
            isLoading={isLoading}
          />

          {isLoading && (
            <div className='mt-8 text-center'>
              <div className='inline-flex items-center space-x-2 text-primary'>
                <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-primary'></div>
                <span className='text-lg font-medium'>
                  Analyzing your skin... This may take a few moments.
                </span>
              </div>
            </div>
          )}
        </div>

        <div className='mt-12 text-center text-sm text-gray-500'>
          <p>
            © 2024 BeautyBarn Skin Analysis AI • by{" "}
            <span className='font-semibold'>SuperLabs</span>
          </p>
        </div>
      </div>
    </div>
  )
}

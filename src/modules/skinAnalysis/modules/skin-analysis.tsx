"use client"

import {
  manualSkinAnalyzerClient,
  SkinAnalysisResponse,
  skinAnalyzerClient,
} from "@/api/clients/SkinAnalyzerClient"
import { useState } from "react"
import { toast } from "react-toastify"
import AnalysisLoader from "./analysis-loader"
import AnalysisResults from "./analysis-results"
import ImageUpload from "./image-upload"
import { useCreateSkinAnalysis } from "../mutation/use-create-analysis"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"

import { useStoreSetting } from "@/providers/store-setting-provider"

export default function SkinAnalysis() {
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<SkinAnalysisResponse | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const { customer } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { title } = useStoreSetting()

  const handleImageSelect = (file: File) => {
    if (!customer) {
      setCurrentView("sign-in-email")
    }
    setSelectedFile(file)
  }

  const handleImageClear = () => {
    setSelectedFile(null)
  }

  const createSkinAnalysis = useCreateSkinAnalysis(() => {})

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setIsLoading(true)

    try {
      const response = await manualSkinAnalyzerClient.analyze(selectedFile)
      const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL
      if (!assetsUrl) {
        throw new Error(
          "NEXT_PUBLIC_ASSETS_URL is not defined in the environment variables."
        )
      }
      const imageUrl =
        process.env.NEXT_PUBLIC_ASSETS_URL +
        "/" +
        (response.data?.data?.url ?? "")

      if (imageUrl) {
        createSkinAnalysis.mutate({ imageUrl })
      } else {
        toast.error("Image URL not found in analysis response.")
      }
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

  // if (results) {
  //   return (
  //     <AnalysisResults results={results} onNewAnalysis={handleNewAnalysis} />
  //   )
  // }

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/20 via-primary/10 to-white'>
      <div className='container py-12'>
        <div className='text-center space-y-6 mb-12'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-800'>
            🔬 {title} Skin Analysis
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
        </div>

        <div className='mt-12 text-center text-sm text-gray-500'>
          <p>
            © 2024 {title} Skin Analysis • by{" "}
            <span className='font-semibold'>SuperLabs</span>
          </p>
        </div>
      </div>

      <AnalysisLoader isVisible={isLoading} />
    </div>
  )
}

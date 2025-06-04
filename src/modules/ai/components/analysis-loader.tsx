"use client"

import { useEffect, useState } from "react"

interface AnalysisLoaderProps {
  isVisible: boolean
}

interface LoadingStage {
  id: number
  message: string
  duration: number
}

const loadingStages: LoadingStage[] = [
  { id: 1, message: "Preparing your image...", duration: 1500 },
  { id: 2, message: "Detecting facial features...", duration: 2000 },
  { id: 3, message: "Removing background...", duration: 1800 },
  { id: 4, message: "Loading AI models...", duration: 3000 },
  { id: 5, message: "Analyzing skin conditions...", duration: 4000 },
  { id: 6, message: "Calculating skin metrics...", duration: 2500 },
  { id: 7, message: "Generating recommendations...", duration: 2000 },
  { id: 8, message: "Finalizing analysis...", duration: 1500 },
]

export default function AnalysisLoader({ isVisible }: AnalysisLoaderProps) {
  const [currentStage, setCurrentStage] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isVisible) {
      setCurrentStage(0)
      setProgress(0)
      return
    }

    let stageIndex = 0
    let progressValue = 0
    const totalDuration = loadingStages.reduce(
      (sum, stage) => sum + stage.duration,
      0
    )

    const progressInterval = setInterval(() => {
      progressValue += 100 / (totalDuration / 100) // Update every 100ms
      setProgress(Math.min(progressValue, 100))
    }, 100)

    // Set up stage transitions with proper timing
    let cumulativeTime = 0
    const stageTimeouts: NodeJS.Timeout[] = []

    loadingStages.forEach((stage, index) => {
      cumulativeTime += stage.duration
      if (index < loadingStages.length - 1) {
        const timeout = setTimeout(() => {
          setCurrentStage(index + 1)
        }, cumulativeTime)
        stageTimeouts.push(timeout)
      }
    })

    return () => {
      clearInterval(progressInterval)
      stageTimeouts.forEach((timeout) => clearTimeout(timeout))
    }
  }, [isVisible])

  if (!isVisible) return null

  return (
    <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full mx-auto text-center'>
        {/* Circular Progress Spinner */}
        <div className='relative w-20 h-20 mx-auto mb-8'>
          <svg className='w-20 h-20 transform -rotate-90' viewBox='0 0 80 80'>
            {/* Background circle */}
            <circle
              cx='40'
              cy='40'
              r='36'
              stroke='#f3f4f6'
              strokeWidth='8'
              fill='none'
            />
            {/* Progress circle */}
            <circle
              cx='40'
              cy='40'
              r='36'
              stroke='url(#gradient)'
              strokeWidth='8'
              fill='none'
              strokeLinecap='round'
              strokeDasharray={`${2 * Math.PI * 36}`}
              strokeDashoffset={`${2 * Math.PI * 36 * (1 - progress / 100)}`}
              className='transition-all duration-300 ease-out'
            />
            <defs>
              <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='0%'>
                <stop offset='0%' stopColor='#ec4899' />
                <stop offset='100%' stopColor='#8b5cf6' />
              </linearGradient>
            </defs>
          </svg>

          {/* Percentage in center */}
          <div className='absolute inset-0 flex items-center justify-center'>
            <span className='text-lg font-bold text-gray-700'>
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Main Title */}
        <h2 className='text-2xl md:text-3xl font-bold text-gray-800 mb-4'>
          Analyzing Your Skin...
        </h2>

        {/* Subtitle */}
        <p className='text-gray-600 mb-8 text-sm md:text-base'>
          Our AI is processing your image using advanced dermatological models
        </p>

        {/* Progress Bar */}
        <div className='w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden'>
          <div
            className='h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full transition-all duration-300 ease-out'
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Current Stage Message */}
        <div className='space-y-2'>
          <p className='text-gray-700 font-medium'>
            {loadingStages[currentStage]?.message || "Processing..."}
          </p>

          {/* Stage indicator dots */}
          <div className='flex justify-center space-x-2 mt-4'>
            {loadingStages.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index <= currentStage ? "bg-pink-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className='mt-8 text-xs text-gray-500'>
          <p>This process typically takes 30-60 seconds</p>
          <p className='mt-1'>Please keep this window open</p>
        </div>
      </div>
    </div>
  )
}

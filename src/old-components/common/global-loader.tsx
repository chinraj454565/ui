"use client"

import { useGlobalLoader } from "@/providers/global-loader-provider"
import { cn } from "@/libs/cn"
import Image from "next/image"
import { useEffect, useState } from "react"

const GlobalLoader = () => {
  const { isLoading } = useGlobalLoader()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-white/80 backdrop-blur-sm transition-all duration-300",
        isLoading
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      )}
    >
      <div className='flex flex-col items-center justify-center space-y-4'>
        <div className='relative'>
          <Image
            src='/logo.png'
            alt='Beauty Barn Logo'
            width={200}
            height={100}
            className={cn(
              "transition-all duration-1000 ease-in-out",
              "logo-animation"
            )}
            priority
          />
        </div>
        <div className='flex space-x-1'>
          <div className='w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]'></div>
          <div className='w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]'></div>
          <div className='w-2 h-2 bg-primary rounded-full animate-bounce'></div>
        </div>
      </div>

      <style jsx>{`
        .logo-animation {
          filter: grayscale(100%) brightness(0.8);
          animation: colorTransition 3s ease-in-out infinite alternate;
          transform-origin: center;
        }

        @keyframes colorTransition {
          0% {
            filter: grayscale(100%) brightness(0.8);
            transform: scale(0.95);
          }
          50% {
            filter: grayscale(50%) brightness(0.9);
            transform: scale(1);
          }
          100% {
            filter: grayscale(0%) brightness(1);
            transform: scale(1.05);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-animation {
            animation: none;
            filter: grayscale(0%);
          }
        }
      `}</style>
    </div>
  )
}

export default GlobalLoader

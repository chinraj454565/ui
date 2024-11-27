import { cn } from "@/libs/cn"
import { LoadingOverlay } from "@mantine/core"
import type { FC } from "react"
import { create } from "zustand"

export const useLoaderStore = create<{
  isLoading: boolean
  setIsLoading: (isLoading: boolean) => void
}>((set) => ({
  isLoading: false,
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}))

const LoaderProvider: FC = () => {
  const { isLoading } = useLoaderStore()
  return (
    <div className='relative'>
      <div
        className={cn(
          "absolute inset-0 bg-white/50 backdrop-blur-sm",
          isLoading && "opacity-100"
        )}
      />
      <LoadingOverlay visible={isLoading} />
    </div>
  )
}

export default LoaderProvider

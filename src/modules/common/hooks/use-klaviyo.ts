import { IProduct } from "@/modules/types/product"
import { useEffect, useState } from "react"

interface KlaviyoInstance {
  push: (args: any[]) => void
  track: (event: string, data?: any) => void
  identify: (data: any) => void
}

export function useKlaviyo() {
  const [klaviyoInstance, setKlaviyoInstance] =
    useState<KlaviyoInstance | null>(null)

  useEffect(() => {
    // Guard clause for non-browser environments
    if (typeof window === "undefined") return

    // Check if Klaviyo is already loaded
    if (window.klaviyo) {
      setKlaviyoInstance(window.klaviyo)
      return
    }

    // If Klaviyo isn't available, just log it
    console.log("Klaviyo instance not found")
  }, [])

  const trackViewedProduct = (product: IProduct) => {
    if (!klaviyoInstance) return

    const trackingData = {
      ProductName: product.title,
      ProductID: product.id,
      SKU: product.variants[0].sku,
      Categories: product.breadCrumbs?.map((breadcrumb) => breadcrumb.label),
      ImageURL: product.images[0],
      URL: process.env.NEXT_PUBLIC_BASE_URL + "/product/" + product.handle,
      Brand: product.brand,
      Price: product.variants[0].currentPrice,
      CompareAtPrice: product.variants[0].originalPrice,
    }

    klaviyoInstance.track("Viewed Product", trackingData)
  }

  return {
    trackViewedProduct,
    klaviyoInstance,
  }
}

// Add TypeScript global window interface
declare global {
  interface Window {
    klaviyo: KlaviyoInstance
  }
}

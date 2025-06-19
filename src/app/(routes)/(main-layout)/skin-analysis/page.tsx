import SkinAnalysis from "@/modules/skinAnalysis/modules/skin-analysis"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Skin Analysis | BeautyBarn",
  description:
    "Get advanced dermatological assessment with our  skin analysis tool. Discover your skin type, conditions, and personalized product recommendations.",
  keywords: [
    "skin analysis",
    "dermatology",
    "skin care",
    "beauty",
    "skin assessment",
  ],
}

export default function AISkinAnalysisPage() {
  return <SkinAnalysis />
}

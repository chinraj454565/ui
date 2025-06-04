import SkinAnalysis from "@/modules/ai/components/skin-analysis"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI Skin Analysis | BeautyBarn",
  description: "Get advanced dermatological assessment with our AI-powered skin analysis tool. Discover your skin type, conditions, and personalized product recommendations.",
  keywords: ["skin analysis", "AI dermatology", "skin care", "beauty", "skin assessment"],
}

export default function AISkinAnalysisPage() {
  return <SkinAnalysis />
}

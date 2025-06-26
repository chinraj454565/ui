"use client"

import SkinAnalysisResultPageTemplate from "@/modules/skinAnalysis/template"

interface PageProps {
  params: { id: string }
}

export default function SkinAnalysisResultPage({ params }: PageProps) {
  return <SkinAnalysisResultPageTemplate id={params.id} />
}

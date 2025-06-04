import { skinAnalyzerClient } from "@/api/clients/SkinAnalyzerClient"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const imageFile = formData.get("image") as File

    if (!imageFile) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"]
    if (!allowedTypes.includes(imageFile.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPEG and PNG files are allowed." },
        { status: 400 }
      )
    }

    // Validate file size (max 16MB)
    const maxSize = 16 * 1024 * 1024 // 16MB
    if (imageFile.size > maxSize) {
      return NextResponse.json(
        { error: "File size too large. Maximum size is 16MB." },
        { status: 400 }
      )
    }

    // Call the AI skin analysis API
    const response = await skinAnalyzerClient.analyze(imageFile)

    return NextResponse.json(response.data)
  } catch (error) {
    console.error("AI Skin Analysis Error:", error)
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: `Analysis failed: ${error.message}` },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: "Internal server error during skin analysis" },
      { status: 500 }
    )
  }
}

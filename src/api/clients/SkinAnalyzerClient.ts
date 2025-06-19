import axios, { AxiosResponse } from "axios"
import { IApiResponse } from "../types"

export interface SkinAnalysisResponse {
  overall_assessment: string
  skin_type: string
  skin_tone: string
  perceived_age: number
  eye_age: number
  conditions: {
    acne: number
    redness: number
    eye_area: number
    uniformness: number
    pigmentation: number
    lines: number
    pores: number
  }
  quality_metrics: {
    overall: number
    sharpness: number
    brightness: number
    contrast: number
  }
  skin_metrics: {
    melanin_index: number
    erythema_index: number
    yellowness_index: number
    tewl_simulation: number
    sebum_content: number
    skin_ph: number
    hydration_level: number
    barrier_function_index: number
    color_uniformity: number
    brightness_mean: number
    brightness_std: number
    color_temperature: number
    average_saturation: number
    ita_value: number
    skin_tone_classification: string
    skin_type_details: {
      skin_type: string
      primary_type: string
      secondary_type: string
      confidence: number
      metrics: {
        oil_indicator: number
        texture_roughness: number
        uniformity: number
        redness_ratio: number
        moisture_indicator: number
      }
      scores: {
        oily: number
        normal: number
        combination: number
        dry: number
        sensitive: number
      }
    }
  }
  scientific_analysis: {
    ita_value: number
    melanin_index: number
    erythema_index: number
    yellowness_index: number
    tewl_simulation: number
    sebum_content: number
    skin_ph: number
    hydration_level: number
    barrier_function_index: number
  }
  analysis_metadata: {
    embedding_shape: number[]
    model_version: string
    analysis_timestamp: number
    features_detected: number
    facial_region_analysis: boolean
    scientific_metrics_enabled: boolean
    timestamp: string
    folder_path: string
  }
  background_removed_image: string
  product_recommendations: {
    success: boolean
    primary_concerns: string[]
    skin_type: string
    overall_assessment: string
    recommendations: Array<{
      id: string
      variant_id: string
      title: string
      description: string
      brand: string
      price: number
      regular_price: number
      special_price: number
      has_special_price: boolean
      price_display: string
      image_url: string
      cart_url: string
      handle: string
      relevance_score: number
    }>
    total_products_analyzed: number
    recommendation_count: number
  }
  image_paths: {
    original_image: string
    processed_image: string
    background_removed_image: string
    annotated_images: {
      redness: string
      acne: string
      lines: string
      pores: string
      pigmentation: string
      eye_area: string
      uniformness: string
      combined: string
    }
  }
}

export interface IUploadedImage {
  url: string
  filename: string
  size: number
}

export class SkinAnalyzerClient {
  private readonly baseURL: string

  constructor() {
    this.baseURL =
      process.env.NEXT_PUBLIC_AI_SKIN_API_URL ||
      "https://bbskinai.ashwinsrivastava.com"
  }

  async analyze(imageFile: File): Promise<AxiosResponse<SkinAnalysisResponse>> {
    const formData = new FormData()
    formData.append("image", imageFile)

    const response = await axios.post<SkinAnalysisResponse>(
      `${this.baseURL}/analyze`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 120000,
      }
    )

    return response
  }
}

export class ManualSkinAnalyzerClient {
  private readonly baseURL: string

  constructor() {
    this.baseURL =
      process.env.NEXT_PUBLIC_API_URL || "https://bb3-api.ashwinsrivastava.com"
  }

  async analyze(
    imageFile: File
  ): Promise<AxiosResponse<IApiResponse<IUploadedImage>>> {
    const formData = new FormData()
    formData.append("file", imageFile)

    const response = await axios.post<IApiResponse<IUploadedImage>>(
      `${this.baseURL}/store/image/upload`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 120000,
      }
    )

    return response
  }
}

export const skinAnalyzerClient = new SkinAnalyzerClient()
export const manualSkinAnalyzerClient = new ManualSkinAnalyzerClient()

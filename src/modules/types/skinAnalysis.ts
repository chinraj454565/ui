export enum SkinAnalysisStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export interface ISkinAnalysis {
  id: string
  customerId: string
  imageUrl: string
  status: SkinAnalysisStatus
  skinType: string
  skinTone: string
  perceivedAge: number
  eyeAge: number
  overallAssessment?: string
  metadata?: any | null //
  createdAt: Date
  updatedAt: Date
  completedAt: Date | null
  customer?: ICustomer | null
}
export enum SkinAnalysisPropertyType {
  ACNE = "ACNE",
  REDNESS = "REDNESS",
  LINES = "LINES",
  PORES = "PORES",
  PIGMENTATION = "PIGMENTATION",
  EYE_AREA = "EYE_AREA",
  UNIFORMNESS = "UNIFORMNESS",
  COMBINED = "COMBINED",
}

export interface IProduct {
  id: string
  title: string
  thumbnail: string
  handle: string
  averageRating: number | null
  reviewsCount: number
}

export interface IProductVariant {
  id: string
  title: string
  price: number
  thumbnail: string
  specialPrice: number | null
  specialPriceStartDate: string | null
  specialPriceEndDate: string | null
  inventoryQuantity: number
  prices: any[]
  currentPrice: number
  actualPrice: number
}

export interface ISkinAnalysisRecommendation {
  id: string
  analysisId: string
  productId: string
  variantId: string
  problemType: SkinAnalysisPropertyType
  remarks: string
  priority: number
  product: IProduct
  variant: IProductVariant
  createdAt: Date
  updatedAt: Date
}

export interface ISkinAnalysisProperty {
  id: string
  analysisId: string
  propertyType: SkinAnalysisPropertyType
  severity: number
  notes?: string
  imageUrl?: string
  polygons: any[] // Or define a proper type if available
  createdAt: Date
  updatedAt: Date
}

export interface ISkinAnalysisInfo extends ISkinAnalysis {
  properties: ISkinAnalysisProperty[]
  recommendations: ISkinAnalysisRecommendation[]
}

export interface IVariant {
  id: string
  title: string
  price: number
  thumbnail: string
}

export interface ICustomer {
  id: string
  firstName: string
  lastName: string
  email: string
}

export enum LandingSliderStatusEnum {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export enum LandingSliderPlatformEnum {
  MOBILE = "MOBILE",
  WEB = "WEB",
}

export interface ILandingSlider {
  id: string
  title: string
  description?: string | null
  label?: string | null
  url?: string | null
  image?: string | null
  createdAt: Date
  updatedAt: Date
  createdById?: string | null
  bgColor?: string
  textColor?: string
  status: LandingSliderStatusEnum
  platform?: LandingSliderPlatformEnum
}

export interface ILandingSliderResponse {
  data: ILandingSlider
  message: string
}

export interface ILandingSliderListResponse {
  data: ILandingSlider[]
  total: number
  page: number
  limit: number
  hasNextPage: boolean
}

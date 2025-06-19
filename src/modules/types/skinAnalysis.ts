import { IUser } from "./user"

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
  createdAt: Date
  updatedAt: Date
  completedAt: Date | null
  customer?: IUser | null 
}

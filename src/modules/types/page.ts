export enum PageStatusEnum {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
}

export interface IPage {
  id: string
  title: string
  content: string
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  metaRobots?: string | null
  handle: string
  status: PageStatusEnum
  publishedAt?: Date | null

  // Open Graph
  ogTitle?: string | null
  ogDescription?: string | null
  ogImage?: string | null
  ogType?: string | null

  // Schema.org
  schema?: any

  // Content organization
  template?: string | null
  layout?: string | null
  sortOrder: number
  parentId?: string | null

  // Relations
  parent?: {
    id: string
    title: string
    handle: string
  } | null
  children?: {
    id: string
    title: string
    handle: string
  }[]

  // Timestamps
  createdAt: Date
  updatedAt: Date
  createdById?: string | null
}

export interface IPageListResponse {
  data: IPage[]
  total: number
  page: number
  limit: number
  hasNextPage: boolean
}

export interface IPageResponse {
  data: IPage
  message: string
}

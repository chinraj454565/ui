export interface ICategory {
  id: string
  name: string
  description: string
  handle: string
  imageId: string | null
  parentId: string | null
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  rank: number
  metadata: any | null
  createdById: string
  image: any | null
  parent: ICategory | null
  children: ICategory[]

  subCategories: {
    name: string
    handle: string
    productCount: number
  }[]

  breadcrumbs: {
    label: string
    handle: string
  }[]
}

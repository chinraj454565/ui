export enum ProductAttributeType {
  TEXT = "TEXT",
  BOOLEAN = "BOOLEAN",
  NUMBER = "NUMBER",
  SELECT = "SELECT",
  MULTI_SELECT = "MULTI_SELECT",
}

export interface IProductAttributeValue {
  id: string
  productAttributeId: string
  value: string
  position: number
  metadata: Record<string, any>
}

export interface IProductAttribute {
  id: string
  title: string
  type: ProductAttributeType
  code: string
  isRequired: boolean
  isUnique: boolean
  metadata: Record<string, any>
  productAttributeValues: IProductAttributeValue[]
}

export interface IAddress {
  id: string
  firstName: string
  lastName: string
  street: string
  city: string
  countryCode: string
  state: string
  zipCode: string
  phone: string
  metadata: Record<string, any>
  isDefault: boolean
}

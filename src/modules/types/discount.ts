export enum DiscountType {
  PERCENTAGE = 'PERCENTAGE',
  FIXED = 'FIXED',
}

export enum DiscountStatus {
  ENABLED = 'ENABLED',
  DISABLED = 'DISABLED',
}

export enum Platform {
  WEB = 'WEB',
  MOBILE = 'MOBILE',
  APP = 'APP',
  BOTH = 'BOTH',
}

export interface Discount {
  id: string;
  name: string;
  type: DiscountType;
  value: number;
  code: string;
  totalAmount?: number;
  customerLogin: boolean;
  freeShipping: boolean;
  dateStart?: Date;
  dateEnd?: Date;
  usesPerDiscount?: number;
  usesPerCustomer?: number;
  status: DiscountStatus;
  platform: Platform;
  showOnCart: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdById: string;
  minimumOrderAmount?: number;
  maximumOrderAmount?: number;
}

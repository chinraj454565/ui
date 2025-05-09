export interface IDashboardAnalyticsResponse {
  totalSales: {
    value: number
    percentageChange: number
  }
  totalOrders: {
    value: number
    percentageChange: number
  }
  customers: {
    value: number
    percentageChange: number
  }
  averageOrderValue: {
    value: number
    percentageChange: number
  }
  activeVisitors: number
  topPages: {
    page: string
    visitors: number
  }[]
  topDevices: {
    deviceType: string
    visits: number
  }[]
  topCities: {
    city: string
    visits: number
  }[]
  topReferrals: {
    referrer: string
    visits: number
  }[]
  conversionRates: {
    salesConversionRate: number
    signupConversionRate: number
  }
  cartAbandonmentRate: {
    abandonmentRate: number
  }
  graphData: {
    totalSales: {
      x: string
      y: unknown
    }[]
    visitors: {
      x: string
      y: unknown
    }[]
  }
  totalVisitors: number
}

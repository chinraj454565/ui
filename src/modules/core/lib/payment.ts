export const getPaymentMethod = (method?: string | null) => {
  switch (method) {
    case "cashOnDelivery":
      return "Cash on Delivery"
    case "phonepe":
      return "UPI (PhonePe)"
    case "ccavenue":
      return "Credit/Debit Card (CCAvenue)"
    case "card":
      return "Credit/Debit Card"
    default:
      return method
  }
}

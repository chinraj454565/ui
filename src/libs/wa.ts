const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "916009573246"

export const whatsappUrl = (text: string) =>
  `https://web.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${text}`

export interface OfferProduct {
  id: number
  name: string
  brand: string
  image: string
  originalPrice: number
  discountedPrice: number
  discountPercentage: number
  volume: string
  rating: number
  url: string
}

export const offersData: OfferProduct[] = [
  {
    id: 1,
    name: "Lilybyred Bloody Liar Coating Tint - Strong Cherry",
    brand: "Lilybyred",
    image: "/images/offers/lilybyred-tint.jpg",
    originalPrice: 1160,
    discountedPrice: 1160,
    discountPercentage: 10,
    volume: "50 ml",
    rating: 4.5,
    url: "/product/lilybyred-bloody-liar-coating-tint"
  },
  {
    id: 2,
    name: "COSRX Advanced Snail 96 Mucin Power Essence",
    brand: "COSRX",
    image: "/images/offers/cosrx-essence.jpg",
    originalPrice: 1160,
    discountedPrice: 1160,
    discountPercentage: 15,
    volume: "50 ml",
    rating: 4.8,
    url: "/product/cosrx-advanced-snail-essence"
  },
  {
    id: 3,
    name: "Axis-Y Summer Clear Skin Trio",
    brand: "Axis-Y",
    image: "/images/offers/axis-y-trio.jpg",
    originalPrice: 3999,
    discountedPrice: 3399,
    discountPercentage: 15,
    volume: "50 ml",
    rating: 4.3,
    url: "/product/axis-y-summer-clear-skin-trio"
  },
  {
    id: 4,
    name: "Dear Klairs Rich Moist Soothing Cream",
    brand: "Dear Klairs",
    image: "/images/offers/klairs-cream.jpg",
    originalPrice: 1155,
    discountedPrice: 1155,
    discountPercentage: 12,
    volume: "50 ml",
    rating: 4.6,
    url: "/product/dear-klairs-rich-moist-soothing-cream"
  },
  {
    id: 5,
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    image: "/images/offers/ordinary-niacinamide.jpg",
    originalPrice: 899,
    discountedPrice: 719,
    discountPercentage: 20,
    volume: "30 ml",
    rating: 4.4,
    url: "/product/the-ordinary-niacinamide"
  },
  {
    id: 6,
    name: "CeraVe Hydrating Cleanser",
    brand: "CeraVe",
    image: "/images/offers/cerave-cleanser.jpg",
    originalPrice: 1299,
    discountedPrice: 1039,
    discountPercentage: 20,
    volume: "236 ml",
    rating: 4.7,
    url: "/product/cerave-hydrating-cleanser"
  }
]

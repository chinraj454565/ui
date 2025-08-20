export interface Brand {
  id: number
  name: string
  image: string
  url: string
}

export const brands: Brand[] = [
  {
    id: 1,
    name: "Axis-Y",
    image: "/images/brands/axis-y.png",
    url: "/brands/axis-y",
  },
  {
    id: 2,
    name: "Some By Mi",
    image: "/images/brands/some-by-mi.png",
    url: "/brands/somebymi",
  },
  {
    id: 3,
    name: "Beauty of Joseon",
    image: "/images/brands/boj.png",
    url: "/brands/beauty-of-joseon",
  },
  {
    id: 4,
    name: "Klairs",
    image: "/images/brands/klairs.png",
    url: "/brands/dear-klairs",
  },
  {
    id: 5,
    name: "COSRX",
    image: "/images/brands/i-m-from.png",
    url: "/brands/im-from",
  },
]

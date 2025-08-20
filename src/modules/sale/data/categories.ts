const urlEncode = (str: string) => {
  return encodeURIComponent(str)
}
export const shopByCategories = [
  {
    id: 1,
    name: "Skin Care",
    image: "/category/skincare.jpg",
    url: "/search?q=skin+care",
    description: "Up to 40% Off on Glow-Boosting Serums",
  },
  {
    id: 2,
    name: "Hair Care",
    image: "/category/haircare.jpg",
    url: "/search?q=hair+care",
    description: "Flat 15% Off on Shampoos & Conditioners",
  },
  {
    id: 3,
    name: "Makeup And tools",
    image: "/category/makeupandtools.jpg",
    url: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
      "Makeup and Tools"
    )}"]}`,
    description: "Up to 35% Off on Lip & Eye Makeup",
  },
]

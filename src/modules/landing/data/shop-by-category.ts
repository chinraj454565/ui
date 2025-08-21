const urlEncode = (str: string) => encodeURIComponent(str)

export const shopByCategories = [
  {
    id: 1,
    name: "Skin Care",
    image: "/images/shop-by-category/skin-care.png",
    url: "/search?q=skin+care",
  },
  {
    id: 2,
    name: "Body Care",
    image: "/images/shop-by-category/body-care.png",
    url: "/search?q=body+care",
  },
  {
    id: 3,
    name: "Makeup",
    image: "/images/shop-by-category/makeup.png",
    url: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
      "Makeup and Tools"
    )}"]}`,
  },
  {
    id: 4,
    name: "Men's Skincare",
    image: "/images/shop-by-category/mens-skincare.png",
    url: "/product-tag/mens-routine",
  },
  {
    id: 5,
    name: "Travel Kits",
    image: "/images/shop-by-category/travel-kits.png",
    href: "/product-tag/travel-kits-minis",
  },
  {
    id: 6,
    name: "Bath & Body",
    image: "/images/shop-by-category/body-care.png",
    url: "/search?q=bath",
  },
]

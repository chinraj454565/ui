const urlEncode = (str: string) => encodeURIComponent(str);

export const categories = [
  {
    id: 1,
    name: "Skincare",
    image: "static-images/all-categories/Skincare.jpg",
    url: "/search",
  },
  {
    id: 2,
    name: "Makeup",
    image: "static-images/all-categories/Makeup.jpg",
    url: "/product-category/makeup-tools",
  },
  {
    id: 3,
    name: "Hair",
    image: "static-images/all-categories/Haircare.jpg",
    url: "/product-category/hair-care",
  },
  {
    id: 4,
    name: "Bodycare",
    image: "static-images/all-categories/Body-Care.jpg",
    url: "/product-category/body-care",
  },
  {
    id: 5,
    name: "Travel Kit & Minis",
    image: "static-images/all-categories/Travel-Kits-Minis.jpg",
    href: "/product-tag/travel-kit-minis",
  },
  {
    id: 5,
    name: "Men's Skincare",
    image: "static-images/all-categories/Mens-Skincare.jpg",
    href: "/product-tag/mens-routine",
  },
];

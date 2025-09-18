const urlEncode = (str: string) => {
  return encodeURIComponent(str);
};
export const shopByCategories = [
  {
    id: 1,
    name: "Hair Care",
    image: "/static-images/sale-categories/Hair-Care.jpg",
    url: "/product-category/hair-care",
    description: "Repair. Protect. Transform.",
  },
  {
    id: 2,
    name: "Body Care",
    image: "/static-images/sale-categories/Body-Care.jpg",
    url: "/product-category/body-care",
    description: "Hydrate. Smooth. Glow.",
  },
  {
    id: 3,
    name: "Men's Skincare",
    image: "/static-images/sale-categories/Mens-Skincare.jpg",
    url: `/product-tag/mens-routine`,
    description: "Simple. Effective. No extra steps.",
  },
];

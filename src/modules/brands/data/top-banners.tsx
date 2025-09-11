// brandBanners.tsx
export interface BrandBanner {
  id: string
  image: string
  link: string
}

export const brandBanners: BrandBanner[] = [
  {
    id: "brand-banner1",
    image: "/brands/banner1.png",
    link: "/brands/ilimi",
  },
  {
    id: "brand-banner2",
    image: "/brands/banner2.png",
    link: "/brands/isntree",
  },
  {
    id: "brand-banner3",
    image: "/brands/banner3.png",
    link: "/brands/dear-klairs",
  },
  {
    id: "brand-banner4",
    image: "/brands/banner4.png",
    link: "/brands/medicube",
  },
  {
    id: "brand-banner5",
    image: "/brands/banner5.png",
    link: "/brands/numbuzin",
  },
]

export interface Brand {
  id: number;
  name: string;
  image: string;
  url: string;
}

export const brands: Brand[] = [
  {
    id: 1,
    name: "Axis-Y",
    image: "/static-images/home-brands/axis-y.png",
    url: "/brands/axis-y",
  },

  {
    id: 2,
    name: "Beauty of Joseon",
    image: "/static-images/home-brands/boj.png",
    url: "/brands/beauty-of-joseon",
  },
  {
    id: 3,
    name: "COSRX",
    image: "/static-images/home-brands/cosrx.png",
    url: "/brands/cosrx",
  },
  {
    id: 4,
    name: "I'm From",
    image: "/static-images/home-brands/i-m-from.png",
    url: "/brands/im-from",
  },
  {
    id: 5,
    name: "VT Cosmetics",
    image: "/static-images/home-brands/vt-cosmetics.png",
    url: "/brands/vt-cosmetics",
  },
];

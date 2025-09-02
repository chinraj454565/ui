const urlEncode = (str: string) => encodeURIComponent(str)

export const concerns = [
  {
    id: 1,
    title: "Acne Prone Skin",
    description: "Breakouts, clogged pores, and spots that just won’t go away.",
    image: "/concern/acne.jpg",
    link: `/search?attributes={"PRODUCT_TYPE":["${urlEncode(
      "Best Acne Spots Treatment"
    )}"]}`,
    bg: "bg-[#EFF2EB]",
  },
  {
    id: 2,
    title: "Fine Lines & Wrinkles",
    description: "Early signs of aging, loss of bounce, and visible creases.",
    image: "/concern/Wrinkles.jpg",
    link: "/search?q=anti+aging+wrinkles",
    bg: "bg-[#F5EDFF]",
  },
  {
    id: 3,
    title: "Hydration & Barrier Care",
    description: "Weakened skin barrier, dehydration, or sensitivity.",
    image: "/concern/Hydration.jpg",
    link: `/search?attributes={"SKIN_TYPE":["${urlEncode("Oily")}"]}`,
    bg: "bg-[#EFF3EB]",
  },
  {
    id: 4,
    title: "Pigmentation",
    description: "Dark spots, uneven skin tone, and stubborn marks",
    image: "/concern/Pigmentation.jpg",
    link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
      "Pigmentation Skin Care Products"
    )}"]}`,
    bg: "bg-[#F1F1F0]",
  },
  {
    id: 5,
    title: "Dryness",
    description: "Flaky, tight, or rough skin that craves lasting moisture.",
    image: "/images/concerns/Dryness.webp",
    link: `/search?attributes={"SKIN_TYPE":["${urlEncode("Dry")}"]}`,
    bg: "bg-[#F0F0F0]",
  },
  {
    id: 6,
    title: "Dullness",
    description: "Tired-looking skin lacking freshness and life.",
    image: "/concern/Dullness.jpg",
    link: `/search?attributes={"SKIN_CONCERN":["${urlEncode("Dullness")}"]}`,
    bg: "bg-[#F1F1F0]",
  },
  {
    id: 7,
    title: "Redness",
    description: "Irritation, sensitivity, or flushed skin that needs calming.",
    image: "/concern/Redness.jpg",
    link: `/search?attributes={"SKIN_CONCERN":["${urlEncode(
      "Sensitive Skin Products"
    )}"]}`,
    bg: "bg-[#F1F1F0]",
  },
]
